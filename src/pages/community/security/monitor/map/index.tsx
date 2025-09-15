/*
 * @Author: linqibin
 * @Date: 2022-03-29 16:46:43
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-09 10:30:04
 * @Description: 安防监控-实时监控
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Title, Map, Form, Svg } from '@/components'
import { Tree } from 'antd'
import { useApi } from '@/hooks'
import { InfoWindow, Marker } from '@uiw/react-amap'
import InfoContent from './info'
import { reconcileDeviceList, buildTreeData } from './const'
import { AlarmList } from './alarm'
import styles from './index.module.less'
import Video from '../../device/video'
import { dataUrlToFile } from '@/utils/file'
import Snapshot from '../screen/snapshot'
import type { MapEquipmentType } from '@/api/community/security/monitor'
import type { DeviceDataType } from '../screen/snapshot'
import { withAMap } from '@/hoc'
import Main from '@/layouts/main'

const SecurityMonitorMap: React.FC = () => {
  const { useAliyunLiveApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLive, eventList } = useAliyunLiveApi()
  const { useMonitorRealTimeApi, useMonitorDeviceApi } = useApi('SecurityMonitor')
  const { fetchMapEquipment } = useMonitorRealTimeApi()
  const { fetchVideoEquipment } = useMonitorDeviceApi()

  const amap = useRef<AMap.Map>(null)

  const [winPos, setWinPos] = useState<any>()
  const [showWin, setShowWin] = useState(false)
  const [videoSource, setVideoSource] = useState('')
  const [productCode, setProductCode] = useState('')
  const [accessToken, setAccessToken] = useState<string>()
  const [isPtzControl, setIsPtzControl] = useState(0)
  const [deviceName, setDeviceName] = useState('')
  const [devId, setDevId] = useState<number>()
  const [deviceList, setDeviceList] = useState<any[]>([])
  const [deviceTree, setDeviceTree] = useState<any[]>([])
  const [selectKeys, setSelectKeys] = useState<number[]>([0])
  const [projectIds, setProjectIds] = useState('')
  const [showVideo, setShowVideo] = useState(false)
  const [showSnapshot, setShowSnapshot] = useState(false)
  const [shotImg, setShotImg] = useState('')
  const [projectName, setProjectName] = useState('')
  const [deviceData, setDeviceData] = useState<DeviceDataType>()
  const [eventImage, setEventImage] = useState<File>()
  const [eventTime, setEventTime] = useState('')

  const [snapForm] = Form.useForm()

  const activeId = useRef(0)
  const allDevice = useRef<any[]>()

  const fetchVideoSource = useCallback(
    async (id: number) => {
      if (!id) {
        return
      }
      const res = await fetchAliyunVideoLive({ devId: id })
      if (!res?.wsVideoUrl && !res?.videoUrl) {
        return
      }
      setShowWin(true)
      setVideoSource(res.wsVideoUrl || res.videoUrl)
      setProductCode(res.productCode)
      setAccessToken(res.accessToken)
      // setVideoSource('http://10.245.3.241:80/live/10.245.12.67_real_play.live.flv')
    },
    [fetchAliyunVideoLive],
  )

  // const onTokenRefresh = useCallback(() => {
  //   if (devId) {
  //     fetchVideoSource(devId)
  //   }
  // }, [devId, fetchVideoSource])

  //   标记点击事件
  const onMarkerClick = useCallback(
    (item: MapEquipmentType) => {
      console.log(item)
      const { devId: id, longitude, latitude } = item
      activeId.current = id
      setVideoSource('')
      setDevId(id)
      setWinPos([longitude, latitude])
      setDeviceName(item.deviceName)
      setIsPtzControl(item.isPtzControl)
      fetchVideoSource(id)
      setProjectName(item.projectName)
      setDeviceData({
        deviceId: item.deviceId,
        deviceName: item.deviceName,
        spaceName: item.spaceName,
      })
    },
    [fetchVideoSource],
  )
  // 地图点击事件
  const onMapClick = useCallback(() => {
    if (showWin) {
      setShowWin(false)
    }
  }, [showWin])

  // 树选择
  const onTreeSelect = useCallback(
    async (v, opt) => {
      const { node } = opt
      console.log(node)
      if (v.length) {
        setSelectKeys(v)
      }
      // 点击全部
      if (node.key === 0) {
        // 全部项目
        const projects = node.children?.map((item: any) => item?.projectId)?.join(',')
        setProjectIds(projects)
      }
      // 点击单个项目
      if (node.projectId) {
        setProjectIds(node.projectId)
      }
      if (node.devId) {
        // 点击单个设备
        if (node.devId !== devId) {
          setShowWin(false)
        }
        setDevId(node.devId)
        setDeviceList([node])
      } else {
        setShowWin(false)
        // 递归设备树，获取全部设备
        const list = reconcileDeviceList(node.children)
        if (list.length) {
          setDeviceList(list)
          return
        }
        // 异步设备树未加载出来，直接调接口查询
        const res = await fetchVideoEquipment({ projectId: node.projectId })
        console.log(res)
        setDeviceList(res || [])
      }
    },
    [devId, fetchVideoEquipment],
  )

  const onLoadData = useCallback(
    ({ key, children }: any) => {
      return new Promise<void>(async (resolve) => {
        if (children) {
          resolve()
          return
        }
        const res = await fetchMapEquipment({ projectId: key })
        if (!res) {
          return
        }
        const tree = buildTreeData(res)
        setDeviceTree((pre) => {
          const idx = pre[0].children?.findIndex(
            (item: { key: number }) => item.key === tree[0].key,
          )
          pre[0].children[idx] = tree[0]
          return [...pre]
        })
        resolve()
      })
    },
    [fetchMapEquipment],
  )

  // 截图
  const onSnapshot = useCallback(
    (url: string, time: string) => {
      setShotImg(url)
      setShowSnapshot(true)
      setEventTime(time)
      setEventImage(dataUrlToFile(url, `${new Date().getTime()}.png`))
      console.log(deviceData)
    },
    [deviceData],
  )

  // 告警事件点击
  const onAlarmClick = useCallback((id) => {
    const device = allDevice.current?.filter((item) => item.devId === id)
    if (device) {
      setDeviceList(device)
    }
  }, [])

  useEffect(() => {
    if (!showWin) {
      setVideoSource('')
    }
  }, [showWin])

  useEffect(() => {
    ;(async () => {
      // 获取全部项目
      const res = await fetchMapEquipment({})
      if (res) {
        const _projects = res.map((item) => item.projectId).join(',')
        setProjectIds(_projects)
        const tree = buildTreeData(res)
        setDeviceTree([
          {
            title: '全部',
            key: 0,
            value: 0,
            children: tree,
          },
        ])
      }
    })()
  }, [fetchMapEquipment])

  useEffect(() => {
    ;(async () => {
      // 默认获取全部设备
      const res = await fetchVideoEquipment({})
      setDeviceList(res || [])
      allDevice.current = res
    })()
  }, [fetchVideoEquipment])

  useEffect(() => {
    console.log(deviceList)
    if (deviceList.length > 0) {
      // @ts-ignore
      amap.current?.setFitView()
    }
  }, [deviceList])

  const showDeviceList = useMemo(() => {
    return deviceList.filter((item) => item.longitude && item.latitude)
  }, [deviceList])

  return (
    <Main>
      <Title />
      <div className={styles['map-container']} style={{ height: 'calc(100% - 65px)' }}>
        {!!deviceTree?.length && (
          <div className={styles['left-tree']}>
            <Tree
              treeData={deviceTree}
              loadData={onLoadData}
              defaultExpandedKeys={[0]}
              onSelect={onTreeSelect}
              selectedKeys={selectKeys}
            />
          </div>
        )}
        <Map ref={amap} height="100%" onClick={onMapClick}>
          {/* @ts-ignore */}
          {/* <Marker
          position={[116.397637, 39.900001]}
          onClick={() => onMarkerClick(1, [116.397637, 39.900001])}
        >
          <Icon type="webcam" size={25} color="#3d93fd" />
        </Marker> */}
          {/* @ts-ignore */}
          {/* <Marker position={[116.397046, 39.915698]}>
          <AlarmMarker showWindow={showAlarm} />
        </Marker> */}
          <>
            {showDeviceList.map((item) => (
              // @ts-ignore
              <Marker
                key={item.devId}
                position={[item.longitude, item.latitude]}
                onClick={() => onMarkerClick(item)}
                offset={new AMap.Pixel(-12.5, -12.5)}
              >
                {/* <Icon
                  className={cx(styles['webcam-icon'], { [styles.active]: devId === item.devId })}
                  name="webcam2"
                  size={25}
                  color="#FF522B"
                /> */}
                <Svg name="SP_WLSXT_location" width="36px" height="36px" />
              </Marker>
            ))}
            {/* @ts-ignore */}
            <InfoWindow visiable={showWin} position={winPos} isCustom autoMove offset={[10, -10]}>
              <InfoContent
                source={videoSource}
                deviceName={deviceName}
                eventList={eventList}
                onClose={() => setShowWin(false)}
                onShowVideo={() => setShowVideo(true)}
                productCode={productCode}
                accessToken={accessToken}
                // onTokenRefresh={onTokenRefresh}
              />
            </InfoWindow>
          </>
        </Map>
      </div>
      <AlarmList projectIds={projectIds} onClick={onAlarmClick} />
      <Video
        visible={showVideo}
        deviceName={deviceName}
        onSnapshot={onSnapshot}
        onCancel={() => setShowVideo(false)}
        src={videoSource}
        productCode={productCode}
        accessToken={accessToken}
        devId={devId}
        isPtzControl={isPtzControl}
      />
      <Snapshot
        form={snapForm}
        visible={showSnapshot}
        url={shotImg}
        devId={devId}
        deviceData={deviceData}
        projectName={projectName}
        eventTime={eventTime}
        eventImage={eventImage}
        onSuccess={() => setShowSnapshot(false)}
        onCancel={() => setShowSnapshot(false)}
      />
    </Main>
  )
}
export default withAMap(SecurityMonitorMap)
