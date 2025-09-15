/*
 * @Author: linqibin
 * @Date: 2024-12-19 08:51:34
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-19 14:15:12
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useEffect, useRef } from 'react'
import ReactDOM from 'react-dom/client'
import VideoPlayer from '@/pages/community/security/monitor/map/live'
import { useApi } from '@hooks'

const dots = [
  { lat: 22.543968, lng: 114.057083 },
  { lat: 22.546886, lng: 114.018443 },
  { lat: 22.550815, lng: 114.023365 },
]

const HuaweiMap: React.FC = () => {
  const { useAliyunLiveApi } = useApi('SecurityVideo')
  const { fetchAliyunVideoLive } = useAliyunLiveApi()

  const mapRef = useRef<any>()
  const root = useRef<ReactDOM.Root>()

  const generateMarkers = useCallback((locations) => {
    const markers: any[] = []
    for (let i = 0; i < locations.length; i++) {
      const opts = {
        position: locations[i],
        zIndex: 10,
        label: {
          text: `摄像头${i + 1}`,
          offsetY: -40,
          fontSize: '12px',
          strokeColor: '#fff',
          strokeWeight: 10,
        },
        icon: {
          url: '/vite.svg',
          scale: 0.8,
        },
      }
      // @ts-ignore
      markers.push(new window.HWMapJsSDK.HWMarker(opts))
    }
    return markers
  }, [])

  const initMap = useCallback(() => {
    const mapOptions: any = {}
    // 设置地图中心点坐标
    mapOptions.center = { lat: 22.543968, lng: 114.057083 }
    // 设置地图初始化缩放级别
    mapOptions.zoom = 16
    // 设置地图语言
    //   mapOptions.language = 'ENG'
    // 设置地图加载时使用的瓦片类型，支持vector（矢量）或raster（栅格）
    mapOptions.sourceType = 'vector'
    // 创建地图对象
    //   @ts-ignore
    mapRef.current = new window.HWMapJsSDK.HWMap(document.getElementById('huawei-map'), mapOptions)
  }, [])

  useEffect(() => {
    // @ts-ignore
    if (window.HWMapJsSDK) {
      initMap()
      return
    }
    window.addEventListener('PetalMaps', () => {
      initMap()
    })
  }, [initMap])

  useEffect(() => {
    setTimeout(() => {
      console.log(mapRef.current)
      // @ts-ignore
      const markers = generateMarkers(dots)
      console.log(markers)
      // @ts-ignore
      const markerCluster = new window.HWMapJsSDK.HWMarkerCluster(mapRef.current, markers)
      console.log(markerCluster)
      // @ts-ignore
      const infoWindow = new window.HWMapJsSDK.HWInfoWindow({
        map: mapRef.current,
        // position: { lat: 22.543968, lng: 114.057083 },
        content:
          '<div id="infoWindow" style="width:334px;height:209px;background-color:#000;"></div>',
        offset: [0, -40],
      })

      markers.forEach((marker) => {
        marker.addListener('click', async () => {
          infoWindow.close()
          infoWindow.open(marker)
          const res = await fetchAliyunVideoLive({ devId: 1816 })
          if (!res) {
            return
          }
          root.current = ReactDOM.createRoot(document.getElementById('infoWindow') as HTMLElement)
          root.current.render(
            <VideoPlayer
              id="map-device-video"
              src={res.wsVideoUrl || res.videoUrl}
              control
              productCode={res.productCode}
              accessToken={res.accessToken}
              width={334}
              height={209}
            />,
          )
        })
      })

      infoWindow.addListener('close', () => {
        root.current?.unmount()
      })

      mapRef.current?.on('click', (e) => {
        // @ts-ignore
        const lnglat = new window.HWMapJsSDK.HWMapUtils.epsgToLatLng(e.coordinate)
        console.log(lnglat)
      })
    }, 1000)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <div id="huawei-map" style={{ width: '100vw', height: '100vh' }} />
}
export default HuaweiMap
