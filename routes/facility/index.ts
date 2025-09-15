/*
 * @Author: liuyue
 * @Date: 2023-06-13 09:40:26
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-11 16:32:26
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import stash from './stash'
import workOrder from './workOrder'
import inspection from './inspection'
import maintenance from './maintenance'
import knowledgeBase from './knowledgeBase'
import reportForm from './reportForm'
import quality from './quality'
import publish from './publish'
const url = 'facility'

export default [
  {
    path: '/facilities',
    children: [
      {
        path: '/facilities/message',
        component: `${url}/message/index`,
      },
      {
        path: '/facilities/classes',
        component: `${url}/classes/index`,
      },
      {
        path: '/facilities/post',
        component: `${url}/post/index`,
      },
      {
        path: '/facilities/scheduling',
        component: `${url}/scheduling/index`,
      },
      {
        path: '/facilities/onDuty',
        component: `${url}/scheduling/duty/index`,
      },
      {
        path: '/facilities/asset/classifyConfig',
        component: `${url}/asset/config/classify/index`,
      },
      {
        path: '/facilities/asset/brandConfig',
        component: `${url}/asset/config/brand/index`,
      },
      {
        path: '/facilities/asset/ledger',
        component: `${url}/asset/ledger/index`,
      },
      {
        path: '/facilities/asset/ledger/:operate',
        component: `${url}/asset/ledger/operate`,
      },
      {
        path: '/facilities/asset/overview',
        component: `${url}/asset/overview/index`,
      },

      {
        path: '/facilities/asset/status',
        component: `${url}/asset/status/index`,
      },
      {
        path: '/facilities/asset/record',
        component: `${url}/asset/record/index`,
      },
      {
        path: '/facilities/asset/examine',
        component: `${url}/asset/examine/index`,
      },
      {
        path: '/facilities/asset/code',
        component: `${url}/asset/code/index`,
      },
      {
        path: '/facilities/asset/approval',
        component: `${url}/asset/approval/index`,
      },
      {
        path: '/facilities/asset/approval/:operate',
        component: `${url}/asset/approval/detail/index`,
      },
      {
        path: '/facilities/asset/expire',
        component: `${url}/asset/expire/index`,
      },
      {
        path: '/facilities/asset/expire/:operate',
        component: `${url}/asset/expire/maturity/add`,
      },
      {
        path: '/facilities/asset/supplier',
        component: `${url}/asset/supplier/index`,
      },
      {
        path: '/facilities/asset/supplier/:operate',
        component: `${url}/asset/supplier/operate`,
      },
      {
        path: '/facilities/asset/contract',
        component: `${url}/asset/contract/index`,
      },
      {
        path: '/facilities/app/feedback',
        component: `${url}/mobile/feedback/index`,
      },
      {
        path: '/facilities/overview',
        component: `${url}/overview/index`,
      },
      ...stash,
      ...workOrder,
      ...inspection,
      ...maintenance,
      ...knowledgeBase,
      ...reportForm,
      ...quality,
      ...publish,
    ],
  },
]
