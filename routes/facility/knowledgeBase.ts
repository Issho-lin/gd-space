/*
 * @Author: linqibin
 * @Date: 2023-08-03 15:09:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 16:08:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
const url = 'facility/knowledgeBase'

export default [
  {
    path: '/facilities/knowledgeBase/online',
    component: `${url}/online/index`,
  },
  {
    path: '/facilities/knowledgeBase/online/:auth',
    component: `${url}/online/auth/index`,
  },
  {
    path: '/facilities/knowledgeBase/device',
    component: `${url}/device/index`,
  },
  {
    path: '/facilities/knowledgeBase/device/:operate',
    component: `${url}/device/operate`,
  },
  {
    path: '/facilities/knowledgeBase/repair',
    component: `${url}/repair/index`,
  },
  {
    path: '/facilities/knowledgeBase/repair/:operate',
    component: `${url}/repair/operate`,
  },
  {
    path: '/facilities/knowledgeBase/config',
    component: `${url}/config/index`,
  },
]
