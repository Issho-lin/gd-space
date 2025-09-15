/*
 * @Author: linqibin
 * @Date: 2022-01-28 10:04:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-27 18:06:56
 * @Description: 高德地址搜索功能hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useNetworkStore } from '@store/network'
import { message } from 'antd'
import { useCallback, useMemo, useRef, useState } from 'react'

export default function useMap() {
  const amap = useRef<AMap.Map>(null)

  const network = useNetworkStore((state) => state.network)

  const [lng, setLng] = useState<number>()
  const [lat, setLat] = useState<number>()

  const geoCode = useCallback((city) => {
    return new Promise((resolve: (res: any) => void) => {
      try {
        // @ts-ignore
        new AMap.Geocoder({}).getLocation(city, (status: string, result: any) => {
          if (status === 'complete' && result?.geocodes?.length) {
            const lnglat = result.geocodes[0].location
            resolve(lnglat)
          } else {
            message.info('无法解析该位置')
          }
        })
      } catch (err) {
        console.log(err)
      }
    })
  }, [])

  const handleSearchAddress = useCallback(
    async (value: any) => {
      const res = await geoCode(value)
      if (res) {
        setLng(res.lng)
        setLat(res.lat)
        setTimeout(() => {
          // @ts-ignore
          amap.current?.setFitView()
        }, 100)
        return res
      }
    },
    [geoCode],
  )

  const handleMapClick = useCallback((e) => {
    console.log(e)
    try {
      if (e?.lnglat) {
        const { lng: longitude, lat: latitude } = e.lnglat
        setLng(longitude)
        setLat(latitude)
      }
    } catch (err) {
      console.log(err)
    }
  }, [])

  const initGnote = useCallback((gnote: { lng: number | string; lat: number | string }) => {
    setLng(+gnote.lng)
    setLat(+gnote.lat)
    setTimeout(() => {
      // @ts-ignore
      amap.current?.setFitView()
    }, 100)
  }, [])

  const marker = useMemo(() => {
    if (network === 'private') {
      return {
        visible: false,
        position: undefined,
      }
    }
    if (lng && lat) {
      return {
        visible: true,
        position: new AMap.LngLat(lng, lat),
      }
    }
    return {
      visible: false,
      position: new AMap.LngLat(114.057868, 22.543099),
    }
  }, [lng, lat, network])

  return {
    amap,
    lng,
    lat,
    marker,
    initGnote,
    handleSearchAddress,
    handleMapClick,
  }
}
