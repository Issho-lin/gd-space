/*
 * @Author: linqibin
 * @Date: 2023-06-02 15:36:42
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-30 09:14:19
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
// import { useNetworkStore } from '@store/network'
// import { APILoader } from '@uiw/react-amap-api-loader'
import { Row, Space, Spin } from 'antd'
import React, { useEffect, useState } from 'react'
/**
 * 使用高德地图的高阶组件，在地图渲染之前需要使用AMap对象的组件，需要使用此高阶组件包裹
 * @param WrappedComponent
 * @returns
 */
const withAMap = <P extends object>(WrappedComponent: React.FC<P>) => {
  return (props: P) => {
    const [loaded, setLoaded] = useState(false)
    useEffect(() => {
      if (window.AMap) {
        setLoaded(true)
        return
      }
      window.addEventListener('AMap_Loaded', () => {
        setLoaded(true)
      })
    }, [])
    if (!loaded) {
      return (
        <Row style={{ height: '100vh', textAlign: 'center' }} justify="center" align="middle">
          <Space direction="vertical">
            <Spin />
            正在加载地图...
          </Space>
        </Row>
      )
    }
    return (
      // <APILoader akey="6428d35f14c2c9d291b54eb1115babaf" plugins={['AMap.Geocoder']}>
      <WrappedComponent {...props} />
      // </APILoader>
    )
  }
}

export default withAMap
