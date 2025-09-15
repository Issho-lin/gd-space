/*
 * @Author: liuyue
 * @Date: 2022-03-04 10:53:20
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-23 16:59:44
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export default [
  {
    path: 'access-overview',
    component: 'community/access/overview/index',
  },
  {
    path: 'access-device',
    component: 'community/access/device/index',
  },
  {
    path: 'access-device/:id',
    component: 'community/access/device/[id].tsx',
  },
  // {
  //   path: 'access-auth',
  //   component: 'community/access/auth/index',
  // },
  // {
  //   path: 'access-auth/:id',
  //   component: 'community/access/auth/[id].tsx',
  // },
  {
    path: 'access-client-auth',
    component: 'community/access/auth/client',
  },
  {
    path: 'access-staff-auth',
    component: 'community/access/auth/staff',
  },
  {
    path: 'access-enterprise-staff-auth',
    component: 'community/access/auth/enterpriseStaff',
  },
  {
    path: 'access-temporary-auth',
    component: 'community/access/temporary/index',
  },
  {
    path: 'access-clientAudit',
    component: 'operate/audit/index',
  },
  {
    path: 'access-visitor',
    component: 'community/access/visitor/index',
  },
  {
    path: 'access-temporary',
    component: 'community/access/temporary/index',
  },
  {
    path: 'access-record',
    component: 'community/access/record/open/index',
  },
  {
    path: 'access-record-invite',
    component: 'community/access/record/invite/index',
  },
  {
    path: 'access-configuration',
    component: 'community/access/configuration/index',
  },
  {
    path: 'access-alarm',
    component: 'community/access/alarm/index',
  },
]
