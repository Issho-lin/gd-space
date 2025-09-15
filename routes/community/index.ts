/*
 * @Author: linqibin
 * @Date: 2021-12-29 09:55:19
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-14 16:44:57
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import access from './access'
import park from './park'
import security from './security'
import building from './building'
import fire from './fire'
import emap from './emap'
import energy from '../energy'

import buildingCtrl from '../building'
import integration from '../integration'
import operate from '../operate'
import configuration from '../configuration'
import dispatch from '../dispatch'
import zone from '../zone'
import irrigation from '../irrigation'
import serviceArea from '../serviceArea'

import workOrder from '../facility/workOrder'
import zutai from './zutai'

const extraRoutes = [...buildingCtrl[0].children, ...integration[0].children].map((item) => ({
  ...item,
  path: '/community' + item.path,
}))

const routes = [
  ...access,
  ...park,
  ...security,
  ...building,
  ...fire,
  ...emap,
  ...energy,
  ...configuration,
  ...dispatch,
  ...zone,
  ...zutai,
  ...irrigation,
  ...serviceArea,
].map((item) => ({
  ...item,
  path: `/community/${item.path}`,
}))

const workOrderRoutes = workOrder.map((item) => ({
  ...item,
  path: item.path.replace('/facilities/', '/community/'),
}))

const operateRoutes = operate[0].children.map((item) => ({
  ...item,
  path: item.path.replace('/operate/', '/community/'),
}))

export default [
  {
    path: '/community',
    children: [...routes, ...extraRoutes, ...operateRoutes, ...workOrderRoutes],
  },
]
