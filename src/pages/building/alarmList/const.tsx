/*
 * @Author: linqibin
 * @Date: 2023-12-27 09:07:07
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-04 16:12:11
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { WARNING_SOURCE_MAP, alarmLevelOptions } from '@/pages/operate/alarmCenter/list/const'
import dayjs from 'dayjs'

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'warningSource',
    title: '告警来源',
    render: (v: number) => WARNING_SOURCE_MAP.get(v),
  },
  {
    key: 'alarmTypeName',
    title: '告警类型',
  },
  {
    key: 'name',
    title: '告警名称',
  },
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'installAddress',
    title: '设备位置',
  },
  {
    key: 'content',
    title: '告警内容',
    ellipsis: true,
  },
  {
    key: 'alarmLevel',
    title: '告警等级',
    render: (text: string) => {
      return typeof text !== 'string' ? (
        '--'
      ) : (
        <span>{alarmLevelOptions.find((item) => item.value === text)?.label ?? '--'}</span>
      )
    },
  },
  {
    key: 'alarmTime',
    title: '告警时间',
    render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
  {
    key: 'statusName',
    title: '消警状态',
  },
  {
    key: 'workOrderStatus',
    title: '工单状态',
  },
  {
    key: 'dealTime',
    title: '恢复时间',
    render: (v: string) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
]
