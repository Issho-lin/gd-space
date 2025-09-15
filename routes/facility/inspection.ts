/*
 * @Author: linqibin
 * @Date: 2024-01-25 15:12:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 16:03:46
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
const url = 'facility/inspection'

export default [
  {
    path: '/facilities/inspection/plan',
    component: `${url}/plan/index`,
  },
  {
    path: '/facilities/inspection/configuration',
    component: `${url}/configuration/index`,
  },
  {
    path: '/facilities/inspection/standard',
    component: `${url}/standard/index`,
  },
  {
    path: '/facilities/inspection/path',
    component: `${url}/path/index`,
  },
  {
    path: '/facilities/inspection/path/:operate',
    component: `${url}/path/operate`,
  },
  {
    path: '/facilities/inspection/record',
    component: `${url}/record/index`,
  },
]
