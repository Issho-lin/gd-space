/*
 * @Author: linqibin
 * @Date: 2024-01-25 15:12:44
 * @LastEditors: linqibin
 * @LastEditTime: 2025-03-27 10:29:32
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export default [
  {
    path: '/building',
    children: [
      {
        path: '/building/electricity-running',
        component: 'building/electricity/running/index',
      },
      {
        path: '/building/electricity-parameter',
        component: 'building/electricity/parameter/index',
      },
      {
        path: '/building/device/:subCategoryId',
        component: 'building/device/index',
      },
      {
        path: '/building/alarm/:subCategoryId',
        component: 'building/alarm/index',
      },
      {
        path: '/building/system-monitor/:subCategoryId',
        component: 'building/monitor/index',
      },
      {
        path: '/building/power-device/:subCategoryId',
        component: 'building/device/index',
      },
      {
        path: '/building/power-device/:subCategoryId/:id',
        component: 'building/device/detail/index',
      },
      {
        path: '/building/power-alarm/:subCategoryId',
        component: 'building/alarm/index',
      },
      {
        path: '/building/power-alarm-list/:subCategoryId',
        component: 'building/alarmList/index',
      },
      {
        path: '/building/power-monitor/:subCategoryId',
        component: 'building/monitor/index',
      },
      {
        path: '/building/water-device/:subCategoryId',
        component: 'building/device/index',
      },
      {
        path: '/building/water-device/:subCategoryId/:id',
        component: 'building/device/detail/index',
      },
      {
        path: '/building/water-alarm/:subCategoryId',
        component: 'building/alarm/index',
      },
      {
        path: '/building/water-alarm-list/:subCategoryId',
        component: 'building/alarmList/index',
      },
      {
        path: '/building/water-monitor/:subCategoryId',
        component: 'building/monitor/index',
      },
      {
        path: '/building/air-device/:subCategoryId',
        component: 'building/device/index',
      },
      {
        path: '/building/air-device/:subCategoryId/:id',
        component: 'building/device/detail/index',
      },
      {
        path: '/building/air-alarm/:subCategoryId',
        component: 'building/alarm/index',
      },
      {
        path: '/building/air-alarm-list/:subCategoryId',
        component: 'building/alarmList/index',
      },
      {
        path: '/building/air-monitor/:subCategoryId',
        component: 'building/monitor/index',
      },
      {
        path: '/building/terminal-device/:subCategoryId',
        component: 'building/device/index',
      },
      {
        path: '/building/terminal-device/:subCategoryId/:id',
        component: 'building/device/detail/index',
      },
      {
        path: '/building/terminal-alarm/:subCategoryId',
        component: 'building/alarm/index',
      },
      {
        path: '/building/terminal-alarm-list/:subCategoryId',
        component: 'building/alarmList/index',
      },
      {
        path: '/building/terminal-monitor/:subCategoryId',
        component: 'building/monitor/index',
      },
      {
        path: '/building/environmental-device/:subCategoryId',
        component: 'building/device/index',
      },
      {
        path: '/building/environmental-device/:subCategoryId/:id',
        component: 'building/device/detail/index',
      },
      {
        path: '/building/environmental-alarm/:subCategoryId',
        component: 'building/alarm/index',
      },
      {
        path: '/building/environmental-alarm-list/:subCategoryId',
        component: 'building/alarmList/index',
      },
      {
        path: '/building/environmental-monitor/:subCategoryId',
        component: 'building/monitor/index',
      },
      {
        path: '/building/dynamic-device/:subCategoryId',
        component: 'building/device/index',
      },
      {
        path: '/building/dynamic-device/:subCategoryId/:id',
        component: 'building/device/detail/index',
      },
      {
        path: '/building/dynamic-alarm/:subCategoryId',
        component: 'building/alarm/index',
      },
      {
        path: '/building/dynamic-alarm-list/:subCategoryId',
        component: 'building/alarmList/index',
      },
      {
        path: '/building/dynamic-monitor/:subCategoryId',
        component: 'building/monitor/index',
      },
      {
        path: '/building/dynamic-thing-model',
        component: 'building/model/index',
      },
      {
        path: '/building/solar-device/:subCategoryId',
        component: 'building/device/index',
      },
      {
        path: '/building/solar-device/:subCategoryId/:id',
        component: 'building/device/detail/index',
      },
      {
        path: '/building/solar-alarm/:subCategoryId',
        component: 'building/alarm/index',
      },
      {
        path: '/building/solar-alarm-list/:subCategoryId',
        component: 'building/alarmList/index',
      },
      {
        path: '/building/solar-monitor/:subCategoryId',
        component: 'building/monitor/index',
      },
      {
        path: '/building/photovoltaic-device/:subCategoryId',
        component: 'building/device/index',
      },
      {
        path: '/building/photovoltaic-device/:subCategoryId/:id',
        component: 'building/device/detail/index',
      },
      {
        path: '/building/photovoltaic-alarm/:subCategoryId',
        component: 'building/alarm/index',
      },
      {
        path: '/building/photovoltaic-alarm-list/:subCategoryId',
        component: 'building/alarmList/index',
      },
      {
        path: '/building/photovoltaic-monitor/:subCategoryId',
        component: 'building/monitor/index',
      },
      {
        path: '/building/charging-device/:subCategoryId',
        component: 'building/device/index',
      },
      {
        path: '/building/charging-device/:subCategoryId/:id',
        component: 'building/device/detail/index',
      },
      {
        path: '/building/charging-alarm/:subCategoryId',
        component: 'building/alarm/index',
      },
      {
        path: '/building/charging-alarm-list/:subCategoryId',
        component: 'building/alarmList/index',
      },
      {
        path: '/building/charging-monitor/:subCategoryId',
        component: 'building/monitor/index',
      },
      {
        path: '/building/device-data',
        component: 'building/deviceData/index',
      },
      {
        path: '/building/device-data/:id',
        component: 'building/deviceData/history',
      },
    ],
  },
]
