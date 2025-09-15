/*
 * @Author: linqibin
 * @Date: 2024-12-20 11:42:17
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-21 11:48:42
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/bi'
import { withAMap, withFullScreen } from '@/hoc'
import { Icon, Map } from '@/components'
import { useMemo, useRef, useState } from 'react'
import Tree from './tree'
import { useNavigate } from 'react-router-dom'
import { getAllTreeNode } from '@/utils/tree'
import { InfoWindow, Marker } from '@uiw/react-amap'
import styles from './index.module.less'
// import { useApi } from '@hooks'
import cx from 'classnames'
// import type { MapEquipmentType } from '@/api/community/security/monitor'
// import VideoModal from '@/pages/setting/platform/electronicMap/monitor/project/video'
// import Statis from './statis'
import Header from './header'
import { ProjectIcon } from './Icon'
import ProjectModal from './projectModal'
import { useApi } from '@hooks'

export type ProjectType = {
  orgId: number
  parentId: number
  orgName: string
  orgType: string
  longitude: string
  latitude: string
  iconName: string
  iconColor: string
}

const FullScreen = withFullScreen(
  <div className={styles.layerbox_item}>
    <Icon name="sh_full" className={styles.item_icon} />
    <span className={styles.item_name}>全屏</span>
  </div>,
)

const ShanghaiCenter: React.FC = () => {
  // const { useMonitorDeviceApi } = useApi('SecurityMonitor')
  // const { fetchVideoEquipment } = useMonitorDeviceApi()
  // const { useAliyunLiveApi } = useApi('SecurityVideo')
  // const { fetchAliyunVideoLive, videoUrl, productCode, accessToken } = useAliyunLiveApi()
  const { useProjectInfo } = useApi('Project')
  const { getProjectInfo, projectInfo } = useProjectInfo()

  const amap = useRef<AMap.Map>(null)

  const navigate = useNavigate()

  const [projectList, setProjectList] = useState<ProjectType[]>([])
  // const [projectNum, setProjectNum] = useState<number>()
  // const [deviceList, setDeviceList] = useState<MapEquipmentType[]>([])
  const [winPos, setWinPos] = useState<AMap.LngLat>()
  const [showWin, setShowWin] = useState(false)
  // const [deviceName, setDeviceName] = useState<string>('')
  const [center, setCenter] = useState<number[] | undefined>([121.473667, 31.230525])

  const getProjectList = (tree: any[]) => {
    if (!tree) {
      setProjectList([])
      return
    }
    const list = getAllTreeNode(tree).filter((item) => item.latitude && item.longitude)
    setProjectList(list)
    setTimeout(() => {
      const overlays = amap.current?.getAllOverlays()
      // console.log(overlays)
      // @ts-ignore
      // amap.current?.setFitView()
      amap.current?.setFitView(overlays, list.length > 50, [250, 40, 320, 220])
    }, 100)
  }

  const onChangeOrg = (node) => {
    setShowWin(false)
    if (node.orgType === '1') {
      // setProjectNum(node.projNum)
      getProjectList(node.children)
      // setDeviceList([])
      return
    }
    if (node.orgType === '0') {
      // navigate(`/bi/shwy-center/screen?orgId=${node.parentId}&projectId=${node.orgId}&full=1`)
      // setProjectNum(1)
      setProjectList([node])
      amap.current?.setCenter([node.longitude, node.latitude])
      // const res = await fetchVideoEquipment({ projectId: node.orgId })
      // setDeviceList(res?.filter(item => item.latitude && item.longitude) ?? [])
      // setProjectList([])
      // setTimeout(() => {
      //   // @ts-ignore
      //   amap.current?.setFitView()
      // }, 100)
    }
  }

  const projectId = useRef<number>()
  // const [curProject, setCurProject] = useState<ProjectType>()

  const onMarkerClick = async (item: ProjectType) => {
    if (projectId.current === item.orgId && showWin) {
      setShowWin(false)
      return
    }
    // setCurProject(item)
    // navigate(`/bi/shwy-center/screen?orgId=${item.parentId}&projectId=${item.orgId}&full=1`)
    const { longitude, latitude } = item
    amap.current?.setCenter([longitude, latitude], false, 100)
    await getProjectInfo({ projectId: item.orgId })
    setTimeout(() => {
      setWinPos([longitude, latitude])
      setShowWin(true)
      projectId.current = item.orgId
    }, 200)
  }

  const onMapClick = () => {
    setShowWin(false)
  }

  // const onDeviceClick = async (item: MapEquipmentType) => {
  //   // console.log(item)
  //   setShowWin(false)
  //   const { devId, longitude, latitude } = item
  //   setWinPos([longitude, latitude])
  //   setDeviceName(item.deviceName)
  //   await fetchAliyunVideoLive({ devId, hasEvent: false })
  //   setShowWin(true)
  // }

  const onSplit = () => {
    navigate('/bi/shwy-center/carousel')
  }

  const [mapType, setMapType] = useState(0)
  const satellite = useMemo(() => new AMap.TileLayer.Satellite({}), [])
  // const mapType = useRef()

  const onChangeMapType = () => {
    // setMapType(pre => Number(!pre))
    if (!amap.current) {
      return
    }
    if (center) {
      setCenter(undefined)
    }

    if (mapType === 0) {
      amap.current?.addLayer(satellite)
    } else {
      amap.current?.removeLayer(satellite)
    }
    // setTimeout(() => {
    //   const overlays = amap.current?.getAllOverlays()
    //   // @ts-ignore
    //   amap.current?.setFitView(overlays, true, [250, 40, 320, 200])
    // }, 0)
    setMapType((pre) => Number(!pre))
  }

  const projectIds = useMemo(() => {
    return projectList.map((item) => item.orgId).join(',')
  }, [projectList])

  // const labelsLayers = useRef<AMap.LabelsLayer[]>([])
  // const labelMarkers = useRef<AMap.LabelMarker[]>([])

  // useEffect(() => {
  //   if (labelsLayers.current.length) {
  //     labelsLayers.current.forEach(item => {
  //       // @ts-ignore
  //       amap.current?.remove(item)
  //     })
  //   }
  //   labelsLayers.current = projectList.map(item => {
  //     const layers = new AMap.LabelsLayer({
  //       zooms: [3, 20],
  //       zIndex: 1000,
  //       collision: false, //该层内标注是否避让
  //       allowCollision: false, //不同标注层之间是否避让
  //     })
  //     const marker = new AMap.LabelMarker({
  //       name: item.orgName,
  //       position: [item.longitude, item.latitude],
  //       zIndex: 16,
  //       rank: 1,
  //       icon: { image: projectIcon },
  //       text: {
  //         content: item.orgName,
  //         direction: 'top',
  //         offset: [0, 0],
  //         style: {
  //           strokeColor: '#ffffff',
  //           fontSize: 14,
  //           fillColor: '#60666E',
  //           strokeWidth: 4,
  //           backgroundColor: 'rgba(0,0,0,0)',
  //         },
  //       },
  //     })
  //     marker.on('click', () => {
  //       onMarkerClick(item)
  //     })
  //     // @ts-ignore
  //     layers.add(marker)
  //     // @ts-ignore
  //     amap.current?.add(layers)
  //     return layers
  //   })
  // // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, [projectList])
  const [collapsed, setCollapsed] = useState(false)

  const [startRuler, setStartRuler] = useState(false)
  const ruler = useRef<any>(null)
  const rangeArr = useRef<any[]>([])
  const rangeSum = useRef(0)
  const [showRangeTotal, setShowRangeTotal] = useState<number>(0)
  const [x, setX] = useState(0)
  const [y, setY] = useState(0)

  const onRulerAddNode = (e) => {
    console.log(e.position)
    rangeArr.current.push(e.position)
    if (rangeArr.current.length > 1) {
      // @ts-ignore
      const res = AMap.GeometryUtil.distance(
        rangeArr.current[rangeArr.current.length - 1],
        rangeArr.current[rangeArr.current.length - 2],
      )
      // setRangeSum(pre => pre + res)
      rangeSum.current += res
    }
  }

  const onMousemove = (e) => {
    console.log(e)
    const { pageX, pageY } = e.originEvent
    setX(pageX + 20)
    setY(pageY + 20)
    if (rangeArr.current.length) {
      // @ts-ignore
      const res = window.AMap.GeometryUtil.distance(
        rangeArr.current[rangeArr.current.length - 1],
        e.lnglat,
      )
      setShowRangeTotal(rangeSum.current + res)
      console.log(rangeSum.current + res)
    }
  }

  const onRulerEnd = () => {
    setStartRuler(false)
    ruler.current.turnOff()
    amap.current?.off('mousemove', onMousemove)
  }

  const onStartRuler = () => {
    if (!ruler.current) {
      // @ts-ignore
      ruler.current = new AMap.RangingTool(amap.current)
      ruler.current.on('addnode', onRulerAddNode)
      ruler.current.on('end', onRulerEnd)
    }
    setShowRangeTotal(0)
    rangeArr.current = []
    rangeSum.current = 0
    if (!startRuler) {
      ruler.current.turnOn()
      amap.current?.on('mousemove', onMousemove)
    } else {
      ruler.current.turnOff()
      amap.current?.off('mousemove', onMousemove)
    }
    setStartRuler((pre) => !pre)
  }

  return (
    <Layout>
      <div id="container" className={styles.container}>
        <Header />
        <Tree
          onChange={onChangeOrg}
          collapsed={collapsed}
          projectIds={projectIds}
          onCollapsed={() => setCollapsed((pre) => !pre)}
        />
        {/* <Statis projectIds={projectIds} projectNum={projectNum} collapsed={collapsed} /> */}
        <Map ref={amap} height="100%" zoom={10} center={center} onClick={onMapClick}>
          <>
            {projectList.map((item) => (
              // @ts-ignore
              <Marker
                key={item.orgId}
                position={[item.longitude, item.latitude]}
                offset={new AMap.Pixel(-12.5, -12.5)}
                onClick={() => onMarkerClick(item)}
              >
                <div className={styles.marker} title={item.orgName}>
                  <span className={styles.dataName}>{item.orgName}</span>
                  {/* <SvgImg name="project" className={styles.icon} /> */}
                  <ProjectIcon
                    color={item.iconColor || '#fe732a'}
                    text={item.iconName || item.orgName[0]}
                  />
                </div>
              </Marker>
            ))}
            {/* {
              projectList.map(item => (
                <LabelMarker
                  key={item.orgId}
                  visiable={true}
                  icon={{ image: projectIcon }}
                  name={item.orgName}
                  text={{
                    content: item.orgName,
                    direction: 'top',
                    offset: [0, 0],
                    style: {
                      strokeColor: '#ffffff',
                      fontSize: 14,
                      fillColor: '#60666E',
                      strokeWidth: 4,
                      backgroundColor: 'rgba(0,0,0,0)',
                    },
                  }}
                  position={[item.longitude, item.latitude]}
                />
              ))
            } */}
            {/* {deviceList.map((item) => (
              // @ts-ignore
              <Marker
                key={item.devId}
                position={[item.longitude, item.latitude]}
                offset={new AMap.Pixel(-12.5, -12.5)}
                onClick={() => onDeviceClick(item)}
              >
                <div className={styles.marker} title={item.deviceName}>
                  <span className={styles.dataName}>{item.deviceName}</span>
                  <Svg name="SP_AISXT_online" width="32px" height="32px" />
                </div>
              </Marker>
            ))} */}
            <InfoWindow visiable={showWin} position={winPos} isCustom autoMove offset={[-180, 260]}>
              {/* <VideoModal
                name={deviceName}
                source={videoUrl}
                productCode={productCode}
                accessToken={accessToken}
                onClose={() => setShowWin(false)}
                visible={showWin}
              /> */}
              <ProjectModal data={projectInfo} />
            </InfoWindow>
          </>
        </Map>
        <div className={cx(styles.layerbox, { [styles.collapsed]: collapsed })}>
          <div
            className={cx(styles.layerbox_item, { [styles.active]: mapType === 1 })}
            onClick={onChangeMapType}
          >
            <Icon name="sh_satellite" className={styles.item_icon} />
            <span className={styles.item_name}>卫星</span>
          </div>
          <div
            className={cx(styles.layerbox_item, { [styles.active]: startRuler })}
            onClick={onStartRuler}
          >
            <Icon name="map-ruler" className={styles.item_icon} />
            <span className={styles.item_name}>测距</span>
          </div>
          <FullScreen />
          <div className={styles.layerbox_item} onClick={onSplit}>
            <Icon name="sh_split" className={styles.item_icon} />
            <span className={styles.item_name}>分屏监控</span>
          </div>
        </div>
        {startRuler && (
          <div className={styles.ruler_tooltip} style={{ left: x, top: y }}>
            {showRangeTotal === 0 ? (
              '单击确定起点'
            ) : (
              <>
                <div>
                  总长：
                  {showRangeTotal < 1000 ? (
                    <>
                      <i className={styles.total}>{Math.floor(showRangeTotal)}</i>米
                    </>
                  ) : (
                    <>
                      <i className={styles.total}>{Number(showRangeTotal / 1000).toFixed(2)}</i>公里
                    </>
                  )}
                </div>
                <div>单击继续，双击或右键结束</div>
              </>
            )}
          </div>
        )}
        <div className={styles.mask_top} />
        <div className={styles.mask_bottom} />
      </div>
    </Layout>
  )
}
export default withAMap(ShanghaiCenter)
