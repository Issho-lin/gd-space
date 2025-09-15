/*
 * @Author: linqibin
 * @Date: 2024-01-18 09:33:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-27 14:23:13
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import React, { useEffect, useImperativeHandle, useMemo, useState } from 'react'
// import { APILoader } from '@uiw/react-amap-api-loader'
import { Map } from '@uiw/react-amap-map'
import type { MapProps } from '@uiw/react-amap-map'
import { useStyleStore } from '@store/style'
import { useNetworkStore } from '@store/network'
import { useTranslation } from 'react-i18next'
interface IP extends MapProps {
  // markers?: any[]
  width?: number | string
  height?: number | string
  className?: string
}

type AMapType =
  | (MapProps & {
      map?: AMap.Map
    })
  | null

const AMap: React.ForwardRefRenderFunction<any, IP> = (
  { width = '100%', height = '100%', zoom = 5, mapStyle, children, className, ...rest },
  ref,
) => {
  const { t } = useTranslation('components')
  const network = useNetworkStore((state) => state.network)
  const [amap, setAmap] = useState<AMapType>(null)
  //   const amap = useRef<(MapProps & { map?: AMap.Map }) | null>(null)
  useImperativeHandle(
    ref,
    () => {
      return amap?.map
    },
    [amap],
  )
  useEffect(() => {
    return () => {
      console.log('map destroy...')
    }
  }, [])
  // useEffect(() => {
  //   console.log(markers)
  // }, [markers])
  const theme = useStyleStore((state) => state.theme)
  const _mapStyle = useMemo(() => {
    if (mapStyle) {
      return mapStyle
    }
    if (theme === 'dark') {
      return 'amap://styles/5466b661e4678123d92c68def3ad9e4b'
    }
    return 'amap://styles/normal'
  }, [mapStyle, theme])
  // console.log(_mapStyle)
  if (network === 'private') {
    return (
      <div
        className={className}
        style={{
          width,
          height,
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'center',
          border: '1px solid #dddddd',
        }}
      >
        {t('$局域网地图功能暂时无法使用。$')}
      </div>
    )
  }
  return (
    <div
      className={className}
      style={{
        width,
        height,
      }}
    >
      {/* <APILoader akey="701fcb491dc0156c3a81de2bc1c31895" plugins={['AMap.Geocoder']}> */}
      <Map ref={setAmap} zoom={zoom} mapStyle={_mapStyle} {...rest}>
        {children}
      </Map>
      {/* </APILoader> */}
    </div>
  )
}
export default React.forwardRef(AMap)
