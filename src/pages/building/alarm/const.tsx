/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:37:32
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-28 17:11:58
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { HandleStatus } from '@/pages/integration/invade/status'
import dayjs from 'dayjs'

export const alarmOptions = [
  {
    value: 2,
    label: '已消警',
  },
  {
    value: 1,
    label: '未消警',
  },
]

export const alarmTypeOptions = [
  {
    value: 1,
    label: '提醒',
  },
  {
    value: 2,
    label: '一般',
  },
  {
    value: 3,
    label: '严重',
  },
  {
    value: 4,
    label: '紧急',
  },
  {
    value: 5,
    label: '未知',
  },
]

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'name',
    title: '告警名称',
  },
  {
    key: 'deviceName',
    title: '告警设备',
  },
  // {
  //   key: 'gradeName',
  //   title: '告警等级',
  //   //render: (text: number) => <ValidStatusSpan status={text} options={alarmTypeOptions} />,
  // },
  {
    key: 'alarmData',
    title: '上报值',
  },
  {
    key: 'alarmTime',
    title: '告警时间',
    render: (v: string) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
  {
    key: 'status',
    title: '告警状态',
    render: (text: number) => <HandleStatus value={text} opt={alarmOptions} />,
  },
  {
    key: 'removeAlarmTime',
    title: '恢复时间',
    render: (v: string) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
  {
    key: 'dealName',
    title: '操作人',
  },
]

export const detailData = [
  {
    key: 1,
    field: 'TEXT',
    label: '设备名称',
    name: 'deviceName',
  },
  {
    key: 2,
    field: 'TEXT',
    label: '告警事件',
    name: 'name',
  },
  // {
  //   key: 3,
  //   field: 'TEXT',
  //   label: '告警等级',
  //   name: 'gradeName',
  // },
  {
    key: 4,
    field: 'TEXT',
    label: '上报值',
    name: 'alarmData',
  },
  {
    key: 5,
    field: 'TEXT',
    label: '报警时间',
    name: 'alarmTime',
  },
  {
    key: 6,
    field: 'TEXT',
    label: '恢复时间',
    name: 'removeAlarmTime',
  },
  {
    key: 7,
    field: 'TEXT',
    label: '消警状态',
    name: 'statusName',
  },
  {
    key: 8,
    field: 'TEXT',
    label: '操作人员',
    name: 'dealName',
  },
  // {
  //   key: 9,
  //   field: 'TEXT',
  //   label: '操作时间',
  //   name: 'dealTime',
  // },
]

export const noAlarmData = [
  {
    key: 10,
    field: 'TEXT',
    label: '设备名称',
    name: 'deviceName',
  },
  {
    key: 11,
    field: 'TEXT',
    label: '告警事件',
    name: 'name',
  },
  // {
  //   key: 12,
  //   field: 'TEXT',
  //   label: '告警等级',
  //   name: 'gradeName',
  // },
  {
    key: 13,
    field: 'TEXT',
    label: '上报值',
    name: 'alarmData',
  },
]
