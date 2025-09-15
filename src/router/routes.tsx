/*
 * @Author: linqibin
 * @Date: 2022-08-30 09:57:52
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-04 11:50:57
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React from 'react'
import config from '@routes'
import { Modal } from 'antd'
// import { Spin } from 'antd'

const pages = import.meta.glob('../pages/**/**.tsx')
const layouts = import.meta.glob('../layouts/**.tsx')
const wrappers = import.meta.glob('../wrappers/**.tsx')

const preComponents = {}

function lazyLoader(componentImport, key: string) {
  return new Promise((resolve) => {
    componentImport()
      .then((res) => {
        preComponents[key] = res
        resolve(res)
      })
      .catch((e) => {
        // 上报错误日志
        if (preComponents[key]) {
          resolve(preComponents[key])
        }
        console.log(e)
        Modal.info({
          title: '系统更新提醒',
          content: '系统版本有功能更新，请刷新页面以保证正常使用',
          okText: '好的',
          centered: true,
          onOk: () => {
            location.reload()
          },
        })
      })
      .catch((e) => {
        console.log(e)
      })
  })
}

export const ReconcileWrapper = (wraps: any[], Node: any, index = 0) => {
  if (index === wraps.length) {
    return <Node />
  }
  const Comp = React.lazy(() =>
    // @ts-ignore
    lazyLoader(wrappers[`../wrappers/${wraps[index]}.tsx`], `../wrappers/${wraps[index]}.tsx`),
  )
  return <Comp>{ReconcileWrapper(wraps, Node, index + 1)}</Comp>
}

const reconcileRoutes: any = (routes: RouteConfig) => {
  return routes.map((route) => {
    const Component = route.component
      ? route.children
        ? React.lazy(() =>
            // @ts-ignore
            lazyLoader(
              layouts[`../layouts/${route.component}.tsx`],
              `../layouts/${route.component}.tsx`,
            ),
          )
        : React.lazy(() =>
            // @ts-ignore
            lazyLoader(pages[`../pages/${route.component}.tsx`], `../pages/${route.component}.tsx`),
          )
      : // @ts-ignore
        React.lazy(() => lazyLoader(layouts['../layouts/fragment.tsx'], '../layouts/fragment.tsx'))
    return {
      ...route,
      component: route.wrappers ? (
        ReconcileWrapper(route.wrappers, Component)
      ) : (
        <Component key={route.path} />
      ),
      children: route.children ? reconcileRoutes(route.children) : null,
    }
  })
}

export type RoutesType = {
  path: string
  component?: JSX.Element
  redirect?: string
  children?: RoutesType
}[]

export default reconcileRoutes(config) as RoutesType
