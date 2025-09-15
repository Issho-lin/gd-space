/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:24:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-07 16:39:58
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { ALARM_TYPE_RESPONSE_LEVEL_Map } from '@/constans/alarm'
import dayjs from 'dayjs'

export const _columns = [
  // {
  //   key: 'categoryName',
  //   title: '所属产品',
  //   ellipsis: true,
  // },
  {
    key: 'alarmType',
    title: '告警类型',
    ellipsis: true,
  },
  {
    key: 'alarmCode',
    title: '告警编码',
    ellipsis: true,
  },
  {
    key: 'responseLevel',
    title: '响应程度',
    ellipsis: true,
    render: (v: any) => ALARM_TYPE_RESPONSE_LEVEL_Map.get(v),
  },
  {
    key: 'remark',
    title: '告警规则描述',
    ellipsis: true,
  },
  {
    key: 'modifier',
    title: '操作人',
    ellipsis: true,
  },
  {
    key: 'updateTime',
    title: '操作时间',
    ellipsis: true,
    render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
]
