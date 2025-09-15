/*
 * @Author: linqibin
 * @Date: 2023-01-05 11:04:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 16:01:10
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import operate from '../operate'

const url = 'integration'

export default [
  {
    path: '/release-device',
    component: `${url}/release/device.new/index`,
  },
  {
    path: '/release-plan',
    component: `${url}/release/plan/index`,
  },
  {
    path: '/release-media',
    component: `${url}/release/media/index`,
  },
  {
    path: '/release-send',
    component: `${url}/release/send/index`,
  },
  {
    path: '/release-log',
    component: `${url}/release/log/index`,
  },
  {
    path: '/release-play-list',
    component: `${url}/release/playList/index`,
  },
  {
    path: '/passenger-flow',
    component: `${url}/flow/index`,
  },
  {
    path: '/passenger-flow-device',
    component: `${url}/flow/deviceMgr/index`,
  },
  {
    path: '/invade-alarm',
    component: `${url}/invade/index`,
  },
  {
    path: '/invade-defense',
    component: `${url}/invade/defense/index`,
  },
  {
    path: '/access-record',
    component: 'community/access/record/open/index',
  },
  {
    path: '/access-device',
    component: 'community/access/device/index',
  },
  {
    path: '/access-visitor',
    component: 'community/access/record/open/visitor',
  },
  {
    path: '/park-overview',
    component: 'community/park/overview/index',
  },
  {
    path: '/park-access',
    component: 'community/park/record/index',
  },
  {
    path: '/park-lot',
    component: 'community/park/lot/index',
  },
  {
    path: '/security-monitor-map',
    component: 'community/security/monitor/map/index',
  },
  {
    path: '/security-device-configuration',
    component: 'community/security/device/configuration/index',
  },
  {
    path: '/security-device',
    component: 'community/security/device/index',
  },
  {
    path: '/security-monitor-screen',
    component: 'community/security/monitor/screen/index',
  },
  {
    path: '/security-monitor-screen/:id',
    component: 'community/security/monitor/screen/back',
  },
  {
    path: '/security-event',
    component: 'community/security/event/index',
  },
  {
    path: '/music-device',
    component: `${url}/music/index`,
  },
  {
    path: '/music-deviceList',
    component: `${url}/music/device/index`,
  },
  {
    path: '/music-info',
    component: `${url}/music/info/index`,
  },
  {
    path: '/patrol-record',
    component: `${url}/patrol/record/index`,
  },
  {
    path: '/patrol-alarm',
    component: `${url}/patrol/alarm/index`,
  },
  {
    path: '/carport-statis',
    component: 'community/park/overview/index',
  },
  {
    path: '/carport-manage',
    component: `${url}/carport/manage/index`,
  },
  ...operate[0].children,
]
