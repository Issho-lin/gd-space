/*
 * @Author: linqibin
 * @Date: 2024-03-28 14:58:45
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-03 10:34:36
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export default [
  {
    path: '/webview',
    //   wrappers: ['@/wrappers/helmet'],
    children: [
      {
        path: '/webview/terms',
        component: 'webview/terms/index',
      },
      {
        path: '/webview/download',
        component: 'webview/download/index',
      },
      {
        path: '/webview/feedback',
        component: 'webview/feedback/index',
      },
      {
        path: '/webview/visitor/invite',
        component: 'webview/visitor/index',
      },
      {
        path: '/webview/visitor/result',
        component: 'webview/visitor/result',
      },
      {
        path: '/webview/visitor/overdue',
        component: 'webview/visitor/overdue',
      },
      {
        path: '/webview/applet/transfer',
        component: 'webview/applet/transfer',
      },
      {
        path: '/webview/applet/activity-code',
        component: 'webview/applet/activityCode',
      },
    ],
  },
]
