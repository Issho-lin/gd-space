/*
 * @Author: linqibin
 * @Date: 2024-07-24 15:35:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-31 11:07:28
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

export default [
  {
    path: 'dispatch/plan-library',
    component: 'dispatch/library/index',
  },
  {
    path: 'dispatch/plan-library/:id',
    component: 'dispatch/library/process',
  },
  {
    path: 'dispatch/plan-emergency',
    component: 'dispatch/emergency/index',
  },
  {
    path: 'dispatch/plan-record',
    component: 'dispatch/record/index',
  },
  {
    path: 'dispatch/plan-record/:id',
    component: 'dispatch/record/execute',
  },
  {
    path: 'dispatch/duty',
    component: 'dispatch/duty/index',
  },
]
