/*
 * @Author: linqibin
 * @Date: 2023-01-05 11:04:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 15:37:59
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import operate from '../operate'

const url = 'integration'

export default [
  {
    path: '/elevator-device',
    component: `${url}/elevator/device/index`,
  },
  {
    path: '/elevator-alarm',
    component: `${url}/elevator/alarm/index`,
  },
  {
    path: '/lighting-manage',
    component: `${url}/lighting/manage/index`,
  },
  {
    path: '/lighting-group',
    component: `${url}/lighting/group/index`,
  },
  {
    path: '/lighting-strategy',
    component: `${url}/lighting/strategy/index`,
  },
  {
    path: '/energy-record',
    component: `${url}/energy/record/index`,
  },
  {
    path: '/energy-alarm',
    component: `${url}/energy/alarm/index`,
  },
  {
    path: '/energy-config',
    component: `${url}/energy/config/index`,
  },
  {
    path: '/energy-current',
    component: `${url}/energy/current/index`,
  },
  {
    path: '/electricity-running',
    component: 'building/electricity/running/index',
  },
  {
    path: '/electricity-parameter',
    component: 'building/electricity/parameter/index',
  },
  {
    path: '/power-device/:subCategoryId',
    component: 'building/device/index',
  },
  {
    path: '/power-device/:subCategoryId/:id',
    component: 'building/device/detail/index',
  },
  {
    path: '/power-alarm/:subCategoryId',
    component: 'building/alarm/index',
  },
  {
    path: '/power-alarm-list/:subCategoryId',
    component: 'building/alarmList/index',
  },
  {
    path: '/power-monitor/:subCategoryId',
    component: 'building/monitor/index',
  },
  {
    path: '/water-device/:subCategoryId',
    component: 'building/device/index',
  },
  {
    path: '/water-device/:subCategoryId/:id',
    component: 'building/device/detail/index',
  },
  {
    path: '/water-alarm/:subCategoryId',
    component: 'building/alarm/index',
  },
  {
    path: '/water-alarm-list/:subCategoryId',
    component: 'building/alarmList/index',
  },
  {
    path: '/water-monitor/:subCategoryId',
    component: 'building/monitor/index',
  },
  {
    path: '/air-device/:subCategoryId',
    component: 'building/device/index',
  },
  {
    path: '/air-device/:subCategoryId/:id',
    component: 'building/device/detail/index',
  },
  {
    path: '/air-alarm/:subCategoryId',
    component: 'building/alarm/index',
  },
  {
    path: '/air-alarm-list/:subCategoryId',
    component: 'building/alarmList/index',
  },
  {
    path: '/air-monitor/:subCategoryId',
    component: 'building/monitor/index',
  },
  {
    path: '/terminal-device/:subCategoryId',
    component: 'building/device/index',
  },
  {
    path: '/terminal-device/:subCategoryId/:id',
    component: 'building/device/detail/index',
  },
  {
    path: '/terminal-alarm/:subCategoryId',
    component: 'building/alarm/index',
  },
  {
    path: '/terminal-alarm-list/:subCategoryId',
    component: 'building/alarmList/index',
  },
  {
    path: '/terminal-monitor/:subCategoryId',
    component: 'building/monitor/index',
  },
  {
    path: '/environmental-device/:subCategoryId',
    component: 'building/device/index',
  },
  {
    path: '/environmental-device/:subCategoryId/:id',
    component: 'building/device/detail/index',
  },
  {
    path: '/environmental-alarm/:subCategoryId',
    component: 'building/alarm/index',
  },
  {
    path: '/environmental-alarm-list/:subCategoryId',
    component: 'building/alarmList/index',
  },
  {
    path: '/environmental-monitor/:subCategoryId',
    component: 'building/monitor/index',
  },
  ...operate[0].children,
]
