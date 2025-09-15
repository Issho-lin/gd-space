/*
 * @Author: linqibin
 * @Date: 2024-01-25 15:12:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 16:11:50
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
const url = 'facility/quality'

export default [
  {
    path: '/facilities/quality/check',
    component: `${url}/check/index`,
  },
  {
    path: '/facilities/quality/check/:operate',
    component: `${url}/check/operate`,
  },
  {
    path: '/facilities/quality/standard/metrics',
    component: `${url}/standard/metrics/index`,
  },
  {
    path: '/facilities/quality/standard/metrics/:operate',
    component: `${url}/standard/metrics/operate`,
  },
  {
    path: '/facilities/quality/standard/plan',
    component: `${url}/standard/plan/index`,
  },
  {
    path: '/facilities/quality/standard/plan/:operate',
    component: `${url}/standard/plan/operate`,
  },
  {
    path: '/facilities/quality/config/basis',
    component: `${url}/config/basis/index`,
  },
  {
    path: '/facilities/quality/config/major',
    component: `${url}/config/major/index`,
  },
  {
    path: '/facilities/quality/config/question',
    component: `${url}/config/question/index`,
  },
]
