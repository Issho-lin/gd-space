/*
 * @Author: linqibin
 * @Date: 2021-12-29 09:55:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 10:48:21
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
const url = 'community/park'

export default [
  // {
  //   path: 'park-overview-old',
  //   component: `${url}/overview/index.old.tsx/index`,
  // },
  {
    path: 'park-overview',
    component: `${url}/overview/index`,
  },
  {
    path: 'park-lot',
    component: `${url}/lot/index`,
  },
  {
    path: 'park-device',
    component: `${url}/device/index`,
  },
  {
    path: 'park-temporary-pay',
    component: `${url}/temporary/pay/index`,
  },
  // {
  //   path: 'park-temporary-billing',
  //   component: `${url}/temporary/billing/index`,
  // },
  // {
  //   path: 'park-temporary-rule',
  //   component: `${url}/temporary/rule/index`,
  // },
  {
    path: 'park-access',
    component: `${url}/record/index`,
  },
  {
    path: 'park-exception-access',
    component: `${url}/record/exception/access`,
  },
  {
    path: 'park-exception-open',
    component: `${url}/record/exception/open`,
  },
  // {
  //   path: 'park-frequently-access',
  //   component: `${url}/record/exception/frequently/index`,
  // },
  // {
  //   path: 'park-long-time',
  //   component: `${url}/record/exception/long/index`,
  // },
  {
    path: 'park-card-register',
    component: `${url}/card/register/index`,
  },
  {
    path: 'park-card-register/:id',
    component: `${url}/card/register/issue/index`,
  },
  {
    path: 'park-month-package',
    component: `${url}/card/package/index`,
  },
  {
    path: 'park-finance-record',
    component: `${url}/finance/record/index`,
  },
  {
    path: 'park-card-audit',
    component: `${url}/finance/audit/card`,
  },
  {
    path: 'park-temp-audit',
    component: `${url}/finance/audit/temp`,
  },
  {
    path: 'park-merchant',
    component: `${url}/merchant/index`,
  },
  // {
  //   path: 'park-applet',
  //   component: `${url}/pay/applet/index`,
  // },
]
