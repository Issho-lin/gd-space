/*
 * @Author: linqibin
 * @Date: 2023-05-04 17:48:24
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-25 17:41:57
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import React from 'react'
import { Routes, Route, Navigate } from 'react-router-dom'
import { NProgress, BrowserRouter } from '@/components'
import routes from './routes'
import type { RoutesType } from './routes'

const reconcileRoute = (_routes: RoutesType) => {
  return _routes.map((route) => {
    return (
      <Route
        key={route.path}
        path={route.path}
        element={
          <React.Suspense fallback={<NProgress />}>
            {route.redirect ? <Navigate to={route.redirect || '/'} /> : route.component}
          </React.Suspense>
        }
      >
        {route.children && reconcileRoute(route.children)}
      </Route>
    )
  })
}

const Router: React.FC = () => {
  return (
    <BrowserRouter>
      <Routes>{reconcileRoute(routes)}</Routes>
    </BrowserRouter>
  )
}
export default Router
