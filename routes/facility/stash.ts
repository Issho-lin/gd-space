/*
 * @Author: linqibin
 * @Date: 2024-01-25 15:12:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 16:13:53
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
const url = 'facility/stash'

export default [
  {
    path: '/facilities/stash/overview',
    component: `${url}/overview/index`,
  },
  {
    path: '/facilities/stash/inventory/materiel',
    component: `${url}/inventory/materiel/index`,
  },
  {
    path: '/facilities/stash/inventory/inAndOut',
    component: `${url}/inventory/inAndOut/index`,
  },
  {
    path: '/facilities/stash/inventory/materielInfo',
    component: `${url}/inventory/materielInfo/index`,
  },
  {
    path: '/facilities/stash/inventory/word',
    component: `${url}/inventory/word/index`,
  },
  {
    path: '/facilities/stash/check',
    component: `${url}/check/index`,
  },
  {
    path: '/facilities/stash/statistical',
    component: `${url}/statistical/index`,
  },
  {
    path: '/facilities/stash/configuration',
    component: `${url}/configuration/index`,
  },
]
