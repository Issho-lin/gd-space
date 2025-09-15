/*
 * @Author: linqibin
 * @Date: 2022-03-29 16:55:53
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-20 11:49:03
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
const url = 'community/security'

export default [
  {
    path: 'security-overview',
    component: `${url}/overview/index`,
  },
  {
    path: 'security-device',
    component: `${url}/device/index`,
  },
  {
    path: 'security-device-configuration',
    component: `${url}/device/configuration/index`,
  },
  {
    path: 'security-monitor-map',
    component: `${url}/monitor/map/index`,
  },
  {
    path: 'security-monitor-project',
    component: `${url}/monitor/project/index`,
  },
  {
    path: 'security-monitor-screen',
    component: `${url}/monitor/screen/index`,
  },
  {
    path: 'security-monitor-screen/:id',
    component: `${url}/monitor/screen/back`,
  },
  {
    path: 'security-monitor-history',
    component: `${url}/monitor/history/index`,
  },
  {
    path: 'security-event',
    component: `${url}/event/index`,
  },
  {
    path: 'security-patrol-task',
    component: `${url}/patrol/task/index`,
  },
  {
    path: 'security-patrol-standard',
    component: `${url}/patrol/standard/index`,
  },
  {
    path: 'security-patrol-list',
    component: `${url}/patrol/list/index`,
  },
  {
    path: 'security-patrol-list/:id',
    component: `${url}/patrol/list/execute`,
  },
  {
    path: 'security-patrol-report',
    component: `${url}/patrol/report/index`,
  },
  {
    path: 'security-patrol-report/:id',
    component: `${url}/patrol/report/detail`,
  },
]
