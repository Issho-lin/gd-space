/*
 * @Author: linqibin
 * @Date: 2024-12-23 17:52:51
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-27 09:59:08
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export default [
  {
    path: '/shwy',
    wrappers: ['auth', 'socket'],
    children: [
      {
        path: '/shwy/monitor-project',
        component: 'bi/shanghai/index',
      },
      {
        path: '/shwy/monitor-screen',
        component: 'setting/platform/electronicMap/monitor/screen/index',
      },
      {
        path: '/shwy/monitor-carousel',
        component: 'setting/platform/electronicMap/monitor/carousel/index',
      },
    ],
  },
]
