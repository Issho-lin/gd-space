/*
 * @Author: linqibin
 * @Date: 2024-10-31 09:08:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-31 10:06:58
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import system from './system'
import platform from './platform'
import basic from './basic'
import zone from '../zone'
import open from '../open'

export default [
  {
    path: '/setting',
    children: [...system, ...platform, ...basic, ...zone, ...open[0].children].map((item) => ({
      ...item,
      path: `/setting/${item.path}`,
    })),
  },
]
