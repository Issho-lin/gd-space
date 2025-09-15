/*
 * @Author: linqibin
 * @Date: 2022-06-14 17:25:44
 * @LastEditors: linqibin
 * @LastEditTime: 2025-03-28 16:39:09
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import zone from '../zone'
import publish from '../facility/publish'

const url = 'operate'

export default [
  {
    path: '/operate',
    children: [
      {
        path: '/operate/alarmInfo',
        component: `${url}/alarm/info/index`,
      },
      {
        path: '/operate/alarmRule',
        component: `${url}/alarm/rule/index`,
      },
      {
        path: '/operate/alarmRule/:id',
        component: `${url}/alarm/rule/config/index`,
      },
      {
        path: '/operate/alarmType',
        component: 'setting/system/alarm/index',
      },
      {
        path: '/operate/fileManage',
        component: `${url}/file/index`,
      },
      {
        path: '/operate/clientAudit',
        component: `${url}/audit/index`,
      },
      {
        path: '/operate/sceneManage',
        component: `${url}/scene/manage/index`,
      },
      {
        /** type: 1-新增，2-编辑，3-详情 */
        path: '/operate/sceneManage/:type',
        component: `${url}/scene/manage/operate`,
      },
      {
        path: '/operate/sceneTemplateManage',
        component: `${url}/scene/template/index`,
      },
      {
        path: '/operate/sceneTemplateManage/:type',
        component: `${url}/scene/template/operate`,
      },
      {
        path: '/operate/linkEvent',
        component: `${url}/event/linkEvent/index`,
      },
      {
        path: '/operate/eventManage',
        component: `${url}/event/manage/index`,
      },

      {
        path: '/operate/workPool',
        component: `${url}/work/pool/index`,
      },
      {
        path: '/operate/workPool/:detail',
        component: 'facility/workOrder/alarm/detail/index',
      },
      {
        path: '/operate/workPool/detail/:id/:isDetail',
        component: `${url}/work/pool/detail`,
      },
      {
        path: '/operate/workTemplate',
        component: `${url}/work/template/index`,
      },
      {
        path: '/operate/workType',
        component: `${url}/work/type/index`,
      },

      {
        path: '/operate/messageNotice',
        component: `${url}/message/notice/index`,
      },
      {
        path: '/operate/mobilePush',
        component: `${url}/message/push/index`,
      },
      {
        path: '/operate/sms',
        component: `${url}/message/sms/index`,
      },
      {
        path: '/operate/messageType',
        component: `${url}/message/type/index`,
      },

      {
        path: '/operate/parameter',
        component: `${url}/parameter/index`,
      },

      {
        path: '/operate/running',
        component: `${url}/running/index`,
      },

      {
        path: '/operate/alarmCenterList',
        component: `${url}/alarmCenter/list/index`,
      },
      {
        path: '/operate/alarm-level',
        component: `${url}/alarmCenter/level/index`,
      },
      {
        path: '/operate/alarm-overview',
        component: `${url}/alarmCenter/overview/index`,
      },
      {
        path: '/operate/running/detail/:id',
        component: `${url}/running/detail`,
      },
      {
        path: '/operate/app-version',
        component: `${url}/version/index`,
      },
      ...zone.map((item) => ({
        ...item,
        path: '/operate/' + item.path,
      })),
      ...publish.map((item) => ({
        ...item,
        path: item.path.replace('facilities', 'operate'),
      })),
    ],
  },
]
