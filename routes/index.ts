/*
 * @Author: linqibin
 * @Date: 2023-05-04 17:39:29
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-23 15:26:15
 * @LastEditors: liuyue
 * @LastEditTime: 2023-05-15 15:00:02
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import BI from './bi'
import Setting from './setting'
import Building from './building'
import Community from './community'
import DJC from './djc'
import Facility from './facility'
import Intergration from './integration'
import Lighting from './lighting'
import Open from './open'
import Operate from './operate'
import Webview from './webview'
import Gdcenter from './gdcenter'
import Shwy from './shwy'

export default [
  {
    path: '/login',
    component: 'login/new',
  },
  {
    path: '/welcome',
    component: 'welcome/index',
    wrappers: ['auth', 'socket'],
  },
  {
    path: '/visitor/invite',
    component: 'community/access/temporary/h5',
  },
  {
    path: '/example',
    component: 'example/index',
  },
  {
    path: '/caseCenterBy3D',
    component: 'caseCenterBy3D/index',
  },
  {
    path: '/example/qrcode',
    component: 'example/qrcode',
  },
  {
    path: '/example/load3d',
    component: 'example/load3d',
  },
  {
    path: '/example/ezuikit',
    component: 'example/ezuikit',
  },
  { path: '/example/huaweiMap', component: 'example/huaweiMap' },
  // {
  //   path: '/example/ezuikit',
  //   component: 'example/ezuikit',
  // },
  ...BI,
  ...Webview,
  ...Shwy,
  {
    path: '/',
    component: 'index',
    wrappers: ['auth', 'socket'],
    children: [
      // {
      //   path: '/home',
      //   // component: 'home/index',
      //   redirect: '/welcome',
      // },
      {
        path: '/',
        redirect: '/welcome',
      },
      {
        path: '/message',
        component: 'facility/message/index',
      },
      ...Setting,
      ...Building,
      ...Community,
      ...DJC,
      ...Facility,
      ...Intergration,
      ...Lighting,
      ...Open,
      ...Operate,
      ...Gdcenter,
    ],
  },
]
