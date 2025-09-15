/*
 * @Author: liuyue
 * @Date: 2023-03-13 10:46:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-01 11:33:10
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import device from './device'
import security from './security'

export default [
  {
    path: '/djc',
    children: device.map((item) => ({
      ...item,
      path: `/djc${item.path}`,
    })),
  },
  {
    path: '/djc-security',
    children: [...security].map((item) => ({
      ...item,
      path: `/djc-security${item.path}`,
    })),
  },
]
