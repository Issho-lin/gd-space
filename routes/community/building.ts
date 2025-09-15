/*
 * @Author: linqibin
 * @Date: 2022-04-25 18:45:29
 * @LastEditors: linqibin
 * @LastEditTime: 2025-03-27 10:15:22
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
const url = 'community/building'

export default [
  // {
  //   path: 'building-device-monitor-v1',
  //   component: `${url}/monitor`,
  // },
  {
    path: 'building-device-monitor',
    component: `${url}/monitor/v2/index`,
  },
  {
    path: 'building-device-manage',
    component: `${url}/config/device/index`,
  },
  {
    path: 'building-log-current',
    component: `${url}/log/current/index`,
  },
  {
    path: 'building-log-history',
    component: `${url}/log/history/index`,
  },
  {
    path: 'building-overview',
    component: `${url}/overview/index`,
  },
  {
    path: 'building-supplier-config',
    component: `${url}/config/supplier/index`,
  },
  // {
  //   path: 'building-error-log-v1',
  //   component: `${url}/errorLog/index`,
  // },
  {
    path: 'building-error-log',
    component: `${url}/errorLog/v2/index`,
  },
  {
    path: 'building-monitor-item',
    component: `${url}/config/data/index`,
  },
  {
    path: 'building-patrol-record',
    component: `${url}/patrolRecord/index`,
  },
  {
    path: 'building-energy-statis',
    component: `${url}/energy/statis/index`,
  },
  {
    path: 'building-energy-overview',
    component: `${url}/energy/view/index`,
  },
  {
    path: 'building-device-house',
    component: `${url}/house/index`,
  },
]
