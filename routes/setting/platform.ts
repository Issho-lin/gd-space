/*
 * @Author: linqibin
 * @Date: 2022-06-14 17:25:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-12 08:40:50
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export default [
  {
    path: 'region',
    component: 'setting/platform/region/index',
  },
  {
    path: 'org',
    component: 'setting/platform/org/index',
  },
  {
    path: 'project',
    component: 'setting/platform/project/index',
  },
  {
    path: 'project-area',
    component: 'setting/platform/projectArea/index',
  },
  {
    path: 'project-ioc-config',
    component: 'setting/platform/projectIoc/index',
  },
  {
    path: 'building',
    component: 'setting/platform/building/index',
  },
  {
    path: 'house',
    component: 'setting/platform/house/index',
  },
  {
    path: 'resident',
    component: 'setting/platform/resident/index',
  },
  {
    path: 'staff',
    component: 'setting/platform/staff/index',
  },
  {
    path: 'worker',
    component: 'setting/platform/worker/index',
  },
  {
    path: 'floor',
    component: 'setting/platform/floor/index',
  },
  {
    path: 'electronic-map-mgr/:type',
    component: 'setting/platform/electronicMap/index',
  },
  {
    path: 'electronic-map-register',
    component: 'setting/platform/electronicMap/register/index',
  },
  {
    path: 'electronic-map-space-sign',
    component: 'setting/platform/electronicMap/spaceSign/index',
  },
  {
    path: 'electronic-map-check/project',
    component: 'setting/platform/electronicMap/check/index',
  },
  {
    path: 'electronic-map-check/area',
    component: 'setting/platform/electronicMap/check/index',
  },
  {
    path: 'electronic-map-check/floor',
    component: 'setting/platform/electronicMap/check/index',
  },
  {
    path: 'templete',
    component: 'setting/platform/tool/templete/index',
  },
  {
    path: 'primitives',
    component: 'setting/platform/tool/primitives/index',
  },
  {
    path: 'configuration',
    component: 'setting/platform/tool/configuration/index',
  },
  {
    path: '/list',
    component: 'setting/platform/tool/list/index',
  },
  {
    path: '/list/:id',
    component: 'setting/platform/tool/list/preview/index',
  },
  {
    path: 'electronic-map-monitor/project',
    component: 'setting/platform/electronicMap/monitor/project/index',
  },
  {
    path: 'electronic-map-monitor/device',
    component: 'setting/platform/electronicMap/monitor/device/index',
  },
  {
    path: 'electronic-map-monitor/screen',
    component: 'setting/platform/electronicMap/monitor/screen/index',
  },
]
