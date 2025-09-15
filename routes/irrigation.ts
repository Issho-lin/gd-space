/*
 * @Author: linqibin
 * @Date: 2025-05-19 09:30:11
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-04 09:58:37
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export default [
  {
    path: 'irrigation/device-list',
    component: 'irrigation/deviceList/index',
  },
  {
    path: 'irrigation/device-list/:id',
    component: 'building/device/detail/index',
  },
  {
    path: 'irrigation/device-group',
    component: 'irrigation/deviceGroup/index',
  },
  {
    path: 'irrigation/alarm-list',
    component: 'irrigation/alarm/index',
  },
  {
    path: 'irrigation/strategy-list',
    component: 'irrigation/strategy/index',
  },
]
