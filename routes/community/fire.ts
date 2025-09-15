/*
 * @Author: linqibin
 * @Date: 2022-12-20 08:51:54
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-07 17:38:22
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
const url = 'community/fire'

export default [
  {
    path: 'fire-config',
    component: `${url}/config/index`,
  },
  {
    path: 'fire-device/:subCategoryId',
    // component: `${url}/device/index`,
    component: 'building/device/index',
  },
  {
    path: 'fire-alarm/:subCategoryId',
    // component: `${url}/alarm/index`,
    component: 'building/alarmList/index',
  },
  {
    path: 'fire-device/:subCategoryId/:id',
    component: 'building/device/detail/index',
  },
]
