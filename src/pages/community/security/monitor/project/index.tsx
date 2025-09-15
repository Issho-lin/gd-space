/*
 * @Author: linqibin
 * @Date: 2024-12-20 11:42:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-24 17:20:10
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { withAMap, withFullScreen } from '@/hoc'
import { Icon, Map, Svg, SvgImg } from '@/components'
import { useMemo, useRef, useState } from 'react'
import Tree from './tree'
import { useNavigate } from 'react-router-dom'
import { getAllTreeNode } from '@/utils/tree'
import { InfoWindow, MapTypeControl, Marker } from '@uiw/react-amap'
import styles from './index.module.less'
import { useApi, useLinkRes, useLocation } from '@hooks'
import cx from 'classnames'
import type { MapEquipmentType } from '@/api/community/security/monitor'
import VideoModal from '@/pages/setting/platform/electronicMap/monitor/project/video'

type ProjectType = {
  orgId: number
  parentId: number
  orgName: string
  orgType: string
  longitude: string
  latitude: string
}

const FullScreen = withFullScreen(
  <div className={styles.layerbox_item}>
    <Icon name="fullPage" className={styles.item_icon} />
    <span className={styles.item_name}>全屏</span>
  </div>,
)

const Layout: React.FC<{ children: React.ReactNode; isFull: boolean }> = ({ children, isFull }) => {
  if (isFull) {
    return <>{children}</>
  }
  return <Main style={{ padding: 0 }}>{children}</Main>
}

const ProjectMap: React.FC = () => {
  const { query } = useLocation<{ full: string }>()

  // const { useMonitorDeviceApi } = useApi('SecurityMonitor')
  // const { fetchVideoEquipment } = useMonitorDeviceApi()
  const { useAliyunLiveApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLive, videoUrl, productCode, accessToken } = useAliyunLiveApi()

  const isFull = useMemo(() => {
    return query.full === '1'
  }, [query.full])

  const amap = useRef<AMap.Map>(null)

  const navigate = useNavigate()

  const [projectList, setProjectList] = useState<ProjectType[]>([])
  const [deviceList, setDeviceList] = useState<MapEquipmentType[]>([])
  const [winPos, setWinPos] = useState<AMap.LngLat>()
  const [showWin, setShowWin] = useState(false)
  const [deviceName, setDeviceName] = useState<string>('')

  const getProjectList = (tree: any[]) => {
    if (!tree) {
      setProjectList([])
      return
    }
    const list = getAllTreeNode(tree).filter((item) => item.latitude && item.longitude)
    console.log(list)
    setProjectList(list)
    setTimeout(() => {
      // @ts-ignore
      amap.current?.setFitView()
    }, 100)
  }

  const onChangeOrg = (node) => {
    if (node.orgType === '1') {
      getProjectList(node.children)
      setDeviceList([])
      return
    }
    if (node.orgType === '0') {
      navigate(
        isFull
          ? `/shwy/monitor-screen?orgId=${node.parentId}&projectId=${node.orgId}&full=1`
          : `/community/electronic-map-monitor/screen?orgId=${node.parentId}&projectId=${node.orgId}`,
      )
      // const res = await fetchVideoEquipment({ projectId: node.orgId })
      // setDeviceList(res?.filter(item => item.latitude && item.longitude) ?? [])
      // setProjectList([])
      // setTimeout(() => {
      //   // @ts-ignore
      //   amap.current?.setFitView()
      // }, 100)
    }
  }

  const onMarkerClick = (item: ProjectType) => {
    navigate(
      isFull
        ? `/shwy/monitor-screen?orgId=${item.parentId}&projectId=${item.orgId}&full=1`
        : `/community/electronic-map-monitor/screen?orgId=${item.parentId}&projectId=${item.orgId}`,
    )
  }

  const onDeviceClick = async (item: MapEquipmentType) => {
    console.log(item)
    setShowWin(false)
    const { devId, longitude, latitude } = item
    setWinPos([longitude, latitude])
    setDeviceName(item.deviceName)
    await fetchAliyunVideoLive({ devId, hasEvent: false })
    setShowWin(true)
  }

  const { onLink } = useLinkRes({ hasBi: false })

  const onSplit = () => {
    navigate('/shwy/monitor-carousel?full=1')
  }

  const [mapType, setMapType] = useState(0)
  const satellite = useMemo(() => new AMap.TileLayer.Satellite({}), [])
  // const mapType = useRef()

  const onChangeMapType = () => {
    // setMapType(pre => Number(!pre))
    if (!amap.current) {
      return
    }
    if (mapType === 0) {
      amap.current?.addLayer(satellite)
    } else {
      amap.current?.removeLayer(satellite)
    }
    setMapType((pre) => Number(!pre))
  }

  return (
    <Layout isFull={isFull}>
      <div id="container" style={{ position: 'relative', height: isFull ? '100vh' : '100%' }}>
        <Tree onChange={onChangeOrg} />
        <Map ref={amap} height="100%" zoom={10} center={[121.473667, 31.230525]}>
          <>
            <MapTypeControl visiable={false} defaultType={mapType} />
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
                  <SvgImg name="project" className={styles.icon} />
                </div>
              </Marker>
            ))}
            {deviceList.map((item) => (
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
            ))}
            <InfoWindow visiable={showWin} position={winPos} isCustom autoMove offset={[10, -10]}>
              <VideoModal
                name={deviceName}
                source={videoUrl}
                productCode={productCode}
                accessToken={accessToken}
                onClose={() => setShowWin(false)}
                visible={showWin}
              />
            </InfoWindow>
          </>
        </Map>
        <div className={styles.layerbox}>
          <div
            className={cx(styles.layerbox_item, { [styles.active]: mapType === 1 })}
            onClick={onChangeMapType}
          >
            <Icon name="satellite" className={styles.item_icon} />
            <span className={styles.item_name}>卫星</span>
          </div>
          <FullScreen />
          {isFull && (
            <>
              <div className={styles.layerbox_item} onClick={() => onLink()}>
                <Icon name="IBMSanniu" className={styles.item_icon} />
                <span className={styles.item_name}>天枢平台</span>
              </div>
              <div className={styles.layerbox_item} onClick={onSplit}>
                <Icon name="splitScreen" className={styles.item_icon} />
                <span className={styles.item_name}>分屏监控</span>
              </div>
            </>
          )}
        </div>
      </div>
    </Layout>
  )
}
export default withAMap(ProjectMap)
