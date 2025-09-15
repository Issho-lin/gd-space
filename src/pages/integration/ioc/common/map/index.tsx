/*
 * @Author: linqibin
 * @Date: 2021-12-06 09:27:31
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-09 10:33:53
 * @Description: 高德地图组件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Map } from '@/components'
import { useApi } from '@/hooks'
import styles from './index.vw.module.less'
import { useDynamicPx } from '@/components/charts/useDynamicPx'
import { Marker, MassMarks, ControlBarControl } from '@uiw/react-amap'
import MapLegend from './mapLegend'
import MarkerPop from './markerPop'
import { arrUnique } from '@/utils/array'
import { mapDevice } from '@/hooks/useApi/integration/mapDevice'

const _AMap: React.FC<{ projectId?: number; type: number }> = ({ projectId, type }) => {
  const massMarksStyle = [
    {
      url: require('@/assets/img/ioc/mapMarkers/video_monitoring_location.png'),
      zIndex: 3,
      size: new AMap.Size(useDynamicPx(33), useDynamicPx(46)),
      anchor: new AMap.Pixel(useDynamicPx(12), useDynamicPx(12)),
    },
    {
      url: require('@/assets/img/ioc/mapMarkers/video_monitoring_location.png'),
      zIndex: 3,
      size: new AMap.Size(useDynamicPx(42), useDynamicPx(59)),
      anchor: new AMap.Pixel(useDynamicPx(12), useDynamicPx(12)),
    },
  ]

  const {
    DeviceIoc: { useIocMapApi },
  } = useApi('Integration')
  const {
    fetchMapDevice,
    videoDevice,
    platformDevice,
    center,
    setVideoDevice,
    setPlatformDevice,
    fetchDeviceRunData,
    deviceRunData,
    setDeviceRunData,
    fetchProjectDetail,
  } = useIocMapApi()

  const { useAliyunLiveApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLive } = useAliyunLiveApi()

  //地图实例
  const amap = useRef<AMap.Map>(null)

  //点位点击
  const [markerSel, setMarkerSel] = useState<any>({ x: 0, y: 0 })
  const [markerPopShow, setMarkerPopShow] = useState(false)
  const [showType, setShowType] = useState('video')

  const [videoSource, setVideoSource] = useState('')

  useEffect(() => {
    return () => {
      console.log('map destroy...')
    }
  }, [])

  //地图点位api
  const [legendActive, setLegendActive] = useState<any>([])

  useEffect(() => {
    if (!projectId) {
      setPlatformDevice([])
      setVideoDevice([])
      return
    }
    setLegendActive([])
    fetchMapDevice({ projectId, type })
  }, [fetchMapDevice, projectId, setPlatformDevice, setVideoDevice, type])

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchProjectDetail({ projectId })
  }, [fetchProjectDetail, projectId])

  //图例数据处理
  const mapLegend = useMemo(() => {
    const arr: any = []
    if (videoDevice.length !== 0) {
      arr.push({ code: 'video_monitoring', title: '视频' })
    }
    if (platformDevice.length !== 0) {
      platformDevice.forEach((item: any) => {
        const title = item.deviceTypeName
          ? item.deviceTypeName
          : mapDevice.filter((items: any) => Object.keys(items)?.[0] === item.deviceCode)?.[0]?.[
              item.deviceCode
            ]
        arr.push({ code: item.deviceCode, title: title })
      })
    }

    return arrUnique(arr, 'code') || [] //去重
  }, [videoDevice.length, platformDevice])

  //图例高亮数组 默认全部高亮
  // useEffect(() => {
  //   const ary = mapLegend.map((item: any) => item.code)
  //   setLegendActive([...ary])
  // }, [mapLegend])

  //图例切换
  const mapLegendChange = useCallback((item) => {
    setLegendActive((pre: string[]) => {
      if (pre.includes(item.code)) {
        return pre.filter((o: string) => o !== item.code)
      }
      return [...pre, item.code]
    })
  }, [])

  //非视频marker点位
  const markers = useMemo(() => {
    const ary = platformDevice.filter((item: any) => {
      return legendActive.includes(item.deviceCode)
    })

    return ary || []
  }, [legendActive, platformDevice])

  const setMarkerContent = useCallback(
    (item: any) => {
      const name = markerSel?.deviceId === item.deviceId ? 'active' : ''
      const html = `
      <svg class="${item.deviceCode} mapMarker ${name}" aria-hidden="true">
      <use xlink:href="#icon-${item.deviceCode}"></use>
    </svg>
      `
      return html
    },
    [markerSel?.deviceId],
  )

  //视频massmarker点位
  const videoMarks = useMemo(() => {
    if (videoDevice.length > 0) {
      return videoDevice
        .map((item: any) => {
          return {
            ...item,
            lnglat: [item.longitude, item.latitude],
            style: markerSel?.deviceId === item.deviceId ? 1 : 0,
          }
        })
        .filter((item: any) => {
          return legendActive.includes(item.deviceCode)
        })
    } else {
      return []
    }
  }, [legendActive, markerSel?.deviceId, videoDevice])

  //切换项目和图例时地图自适应范围
  const getSW = useCallback((list: any) => {
    let south = ''
    let west = ''
    for (const item of list) {
      if ((west && item.longitude < west) || !west) {
        west = item.longitude
      }
      if ((south && item.latitude < south) || !south) {
        south = item.latitude
      }
    }
    return [parseFloat(west), parseFloat(south)]
  }, [])

  const getNE = useCallback((list: any) => {
    let north = ''
    let east = ''
    for (const item of list) {
      if ((east && item.longitude > east) || !east) {
        east = item.longitude
      }
      if ((north && item.latitude > north) || !north) {
        north = item.latitude
      }
    }
    return [parseFloat(east), parseFloat(north)]
  }, [])

  const changeMapBounds = useCallback(() => {
    const allMarkers = videoMarks.concat(markers)

    if (allMarkers.length > 0) {
      const arr: any = []
      if (allMarkers.length !== 0) {
        allMarkers.forEach((item: any) => {
          arr.push({ longitude: item.longitude, latitude: item.latitude })
        })
      }

      const sw = getSW(arr) // 循环所有的点标记，返回最西南的一个经纬度
      const ne = getNE(arr) // 循环所有的点标记，返回最东北的一个经纬度

      const mybounds = new AMap.Bounds(sw, ne)
      const scale = window.innerWidth / 1920

      //  @ts-ignore
      amap.current?.setBounds(mybounds, false, [100 * scale, 270 * scale, 450 * scale, 450 * scale])
    }
    //eslint-disable-next-line react-hooks/exhaustive-deps
  }, [getNE, getSW, markers])

  useEffect(() => {
    changeMapBounds()
  }, [changeMapBounds])

  //点位点击
  const fetchVideoSource = useCallback(
    //视频API
    async (id: number) => {
      if (!id) {
        return
      }
      const res = await fetchAliyunVideoLive({ devId: id })
      if (!res?.wsVideoUrl && !res?.videoUrl) {
        return
      }
      setVideoSource(res.wsVideoUrl || res.videoUrl)
    },
    [fetchAliyunVideoLive],
  )

  const fetchData = useCallback(
    (id: number, projId: number) => {
      if (!id || !projId) {
        return
      }
      fetchDeviceRunData({
        devId: id,
      })
    },
    [fetchDeviceRunData],
  )

  const resetPop = useCallback(() => {
    setMarkerPopShow(false)
    setMarkerSel({ x: 0, y: 0 })
    setVideoSource('')
    setDeviceRunData([])
  }, [setDeviceRunData])

  const marksClick = useCallback(
    (e, types) => {
      const data = types === 'video' ? e.data : e.target.getExtData()

      if (markerSel?.deviceId && data?.deviceId === markerSel?.deviceId) {
        resetPop()
        return
      }

      setMarkerPopShow(false)

      let pixel
      if (types === 'video') {
        const lnglat = new AMap.LngLat(e.data.lnglat[0], e.data.lnglat[1])
        pixel = amap.current?.lngLatToContainer(lnglat)

        setDeviceRunData([])
        fetchVideoSource(data?.deviceId)
      } else {
        pixel = e.pixel

        setVideoSource('')

        fetchData(data?.deviceId, data?.projectId)
      }

      const left = parseInt(pixel?.x || 0, 10)
      const top = parseInt(pixel?.y || 0, 10)

      setMarkerSel({ ...data, x: left, y: top })
      setMarkerPopShow(true)
      setShowType(types)
    },
    [fetchData, fetchVideoSource, markerSel?.deviceId, resetPop, setDeviceRunData],
  )

  useEffect(() => {
    resetPop()
  }, [projectId, resetPop, legendActive])

  useEffect(() => {
    if ((videoDevice.length === 0 && platformDevice.length === 0) || legendActive.length === 0) {
      amap.current?.setCenter(center)
      amap.current?.setZoom(12)
    }
  }, [videoDevice, platformDevice, center, legendActive?.length])

  const centerMarker = useMemo(() => {
    if (center?.length > 0) {
      return [
        {
          key: 1,
          visible: true,
          position: new AMap.LngLat(center[0], center[1]),
        },
      ]
    }
    return []
  }, [center])

  return (
    <div className={type === 2 ? styles.security : ''}>
      <div
        style={{
          width: '100%',
          height: '100%',
          opacity: 1,
          zIndex: 1,
          position: 'absolute',
          top: 0,
        }}
        className={styles.IOC}
      >
        <Map
          ref={amap}
          zoom={18}
          mapStyle={'amap://styles/110fc3663641bc411e0ba9096142f1df'}
          viewMode="3D"
          pitch={0}
          rotation={0}
          // @ts-ignore
          markers={centerMarker}
          onMapMove={() => {
            resetPop()
          }}
          onDragStart={() => {
            resetPop()
          }}
          onResize={() => {
            resetPop()
          }}
          onClick={() => {
            resetPop()
          }}
        >
          <>
            {/* 非视频marker点位 */}
            {markers?.map((item: any) => (
              <Marker
                position={[item.longitude, item.latitude]}
                key={item.deviceId}
                extData={item}
                content={setMarkerContent(item)}
                onClick={(e) => marksClick(e, 'noVideo')}
                topWhenClick={true}
              />
            ))}

            {/* 视频massmarker点位 */}
            <MassMarks
              visiable={legendActive.includes('video_monitoring')}
              data={videoMarks}
              style={massMarksStyle}
              onClick={(e) => marksClick(e, 'video')}
            />

            <ControlBarControl visiable={true} position={'RB'} />
          </>
        </Map>
      </div>

      {/* 图例 */}
      <MapLegend
        mapLegend={mapLegend}
        legendActive={legendActive}
        mapLegendChange={mapLegendChange}
      />

      {/* 点位点击弹窗 */}
      <MarkerPop
        markerPopShow={markerPopShow}
        markerSel={markerSel}
        showType={showType}
        videoSource={videoSource}
        deviceRunData={deviceRunData}
      />
    </div>
  )
}

export default _AMap
