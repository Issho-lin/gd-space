/*
 * @Author: linqibin
 * @Date: 2023-07-28 17:36:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 16:10:02
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
const url = 'facility/maintenance'

export default [
  {
    path: '/facilities/maintenance/plan',
    component: `${url}/plan/index`,
  },
  {
    path: '/facilities/maintenance/plan/:operate',
    component: `${url}/plan/operate`,
  },
  {
    path: '/facilities/maintenance/configuration',
    component: `${url}/configuration/index`,
  },
  {
    path: '/facilities/maintenance/standard',
    component: `${url}/standard/index`,
  },
  {
    path: '/facilities/maintenance/monitor',
    component: `${url}/monitor/index`,
  },
]
