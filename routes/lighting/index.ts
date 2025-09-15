/*
 * @Author: linqibin
 * @Date: 2023-05-16 18:41:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-30 09:28:46
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import energy from '../energy'

const url = 'lighting'

export default [
  {
    path: '/lighting',
    children: [
      {
        path: '/lighting/overview',
        component: `${url}/overview/index`,
      },
      {
        path: '/lighting/device-monitor',
        component: `${url}/device/index`,
      },
      {
        path: '/lighting/energy',
        component: `${url}/energy/index`,
      },
      {
        path: '/lighting/system-monitor',
        component: `${url}/system/index`,
      },
      {
        path: '/lighting/alarm',
        component: `${url}/alarm/index`,
      },
      ...energy.map((item) => ({
        ...item,
        path: '/lighting' + item.path,
      })),
    ],
  },
]
