/*
 * @Author: linqibin
 * @Date: 2022-06-14 17:25:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 16:25:51
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
const url = 'open'

export default [
  {
    path: '/open',
    children: [
      {
        path: '/open/supplier',
        component: `${url}/supplier/index`,
      },
      {
        path: '/open/productType',
        component: `${url}/productType/index`,
      },
      {
        path: '/open/productManage',
        component: `${url}/productManage/index`,
      },
      {
        path: '/open/productManage/:id',
        component: `${url}/productManage/edit`,
      },
      {
        path: '/open/deviceType',
        component: `${url}/deviceType/index`,
      },
      {
        path: '/open/deviceManage',
        component: `${url}/deviceManage/index`,
      },
      {
        path: '/open/deviceManage/:id',
        component: `${url}/deviceManage/debug`,
      },
      {
        path: '/open/deviceManage/bind/:id',
        component: `${url}/deviceManage/bind`,
      },
      {
        path: '/open/gateway',
        component: `${url}/gateway/index`,
      },
      {
        path: '/open/gateway-device',
        component: `${url}/gateway/device/index`,
      },
    ],
  },
]
