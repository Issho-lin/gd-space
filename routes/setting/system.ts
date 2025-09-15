/*
 * @Author: liuyue
 * @Date: 2022-02-15 11:04:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-11 10:07:52
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export default [
  {
    path: 'account',
    component: 'setting/system/account/index',
  },
  {
    path: 'menu',
    component: 'setting/system/menu/index',
  },
  {
    path: 'role',
    component: 'setting/system/role/index',
  },
  {
    path: 'role/:id',
    component: 'setting/system/role/auth',
  },
  {
    path: 'log',
    component: 'setting/system/log/index',
  },
  {
    path: 'param',
    component: 'setting/system/param/index',
  },
  {
    path: 'sms',
    component: 'setting/system/sms/index',
  },
  {
    path: 'interface',
    component: 'setting/system/interface/index',
  },
  {
    path: 'alarm',
    component: 'setting/system/alarm/index',
  },
  {
    path: 'app-version',
    component: 'operate/version/index',
  },
  {
    path: 'app-feedback',
    component: 'facility/mobile/feedback/index',
  },
]
