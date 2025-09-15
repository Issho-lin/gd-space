/*
 * @Author: linqibin
 * @Date: 2023-06-27 17:12:22
 * @LastEditors: linqibin
 * @LastEditTime: 2025-03-31 14:11:47
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
const url = 'facility/workOrder'

export default [
  {
    path: '/facilities/workOrder/alarm',
    component: `${url}/alarm/index`,
  },
  {
    path: '/facilities/workOrder/alarm/:operate',
    component: `${url}/alarm/detail/index`,
  },
  {
    path: '/facilities/workOrder/code',
    component: `${url}/code/index`,
  },
  {
    path: '/facilities/workOrder/my',
    component: `${url}/my/index`,
  },
  {
    path: '/facilities/workOrder/my/:operate',
    component: `${url}/pool/operate`,
  },
  {
    path: '/facilities/workOrder/pool',
    component: `${url}/pool/index`,
  },
  {
    path: '/facilities/workOrder/pool/:operate',
    component: `${url}/pool/operate`,
  },
  {
    path: '/facilities/workOrder/repair',
    component: `${url}/repair/index`,
  },
  {
    path: '/facilities/workOrder/repair/:operate',
    component: `${url}/repair/operate`,
  },
  {
    path: '/facilities/workOrder/repairType',
    component: `${url}/repair/type/index`,
  },
  {
    path: '/facilities/workOrder/type',
    component: `${url}/type/index`,
  },
  {
    path: '/facilities/workOrder/type/:typeCode',
    component: `${url}/type/process`,
  },
  {
    path: '/facilities/workOrder/overview',
    component: `${url}/overview/index`,
  },
]
