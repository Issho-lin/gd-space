/*
 * @Author: liuyue
 * @Date: 2022-02-15 11:04:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-31 10:09:54
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export default [
  {
    path: '/bi',
    wrappers: ['auth', 'socket'],
    children: [
      {
        path: '/bi/dataCenter',
        component: 'bi/dataCenter/index',
      },
      {
        path: '/bi/groupCenter',
        component: 'bi/groupCenter/index',
      },
      {
        path: '/bi/IocCenter',
        component: 'bi/IocCenter/index',
      },
      {
        path: '/bi/integration-securityIoc',
        component: 'integration/ioc/security/index',
      },
      {
        path: '/bi/integration-deviceIoc',
        component: 'integration/ioc/device/index',
      },
      {
        path: '/bi/shwy-center',
        component: 'bi/shanghai/index',
      },
      {
        path: '/bi/shwy-center/screen',
        component: 'bi/shanghai/screen',
      },
      {
        path: '/bi/shwy-center/carousel',
        component: 'bi/shanghai/carousel',
      },
    ],
  },
]
