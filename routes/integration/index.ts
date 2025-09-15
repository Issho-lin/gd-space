/*
 * @Author: linqibin
 * @Date: 2023-01-05 11:04:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-12 09:27:42
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
const url = 'integration'

export default [
  {
    path: '/integration',
    children: [
      {
        path: '/integration/music-device',
        component: `${url}/music/index`,
      },
      {
        path: '/integration/music-deviceList',
        component: `${url}/music/device/index`,
      },
      {
        path: '/integration/music-info',
        component: `${url}/music/info/index`,
      },
      {
        path: '/integration/invade-alarm',
        component: `${url}/invade/index`,
      },
      {
        path: '/integration/invade-defense',
        component: `${url}/invade/defense/index`,
      },
      {
        path: '/integration/patrol-record',
        component: `${url}/patrol/record/index`,
      },
      {
        path: '/integration/patrol-alarm',
        component: `${url}/patrol/alarm/index`,
      },
      {
        path: '/integration/passenger-flow',
        component: `${url}/flow/index`,
      },
      {
        path: '/integration/passenger-flow-device',
        component: `${url}/flow/deviceMgr/index`,
      },
      {
        path: '/integration/passenger-flow-config',
        component: `${url}/flow/config/index`,
      },
      {
        path: '/integration/elevator-device',
        component: `${url}/elevator/device/index`,
      },
      {
        path: '/integration/elevator-alarm',
        component: `${url}/elevator/alarm/index`,
      },
      {
        path: '/integration/lighting-manage',
        component: `${url}/lighting/manage/index`,
      },
      {
        path: '/integration/lighting-group',
        component: `${url}/lighting/group/index`,
      },
      {
        path: '/integration/lighting-strategy',
        component: `${url}/lighting/strategy/index`,
      },
      {
        path: '/integration/energy-record',
        component: `${url}/energy/record/index`,
      },
      {
        path: '/integration/energy-alarm',
        component: `${url}/energy/alarm/index`,
      },
      {
        path: '/integration/energy-config',
        component: `${url}/energy/config/index`,
      },
      {
        path: '/integration/energy-current',
        component: `${url}/energy/current/index`,
      },
      {
        path: '/integration/release-device',
        component: `${url}/release/device.new/index`,
      },
      {
        path: '/integration/release-plan',
        component: `${url}/release/plan/index`,
      },
      {
        path: '/integration/release-media',
        component: `${url}/release/media/index`,
      },
      {
        path: '/integration/release-send',
        component: `${url}/release/send/index`,
      },
      {
        path: '/integration/release-log',
        component: `${url}/release/log/index`,
      },
      {
        path: '/integration/release-play-list',
        component: `${url}/release/playList/index`,
      },
      {
        path: '/integration/carport-statis',
        // component: `${url}/carport/statis`,
        component: 'community/park/overview/index',
      },
      {
        path: '/integration/carport-manage',
        component: `${url}/carport/manage/index`,
      },
      {
        path: '/integration/building-statis',
        component: `${url}/building/statis/index`,
      },
      {
        path: '/integration/building-device',
        component: `${url}/building/device/index`,
      },
      {
        path: '/integration/park-lot',
        component: 'community/park/lot/index',
      },
      {
        path: '/integration/broadcast-alarm',
        component: `${url}/broadcast/alarm/index`,
      },
    ],
  },
]
