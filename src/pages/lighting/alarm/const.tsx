/*
 * @Author: liuyue
 * @Date: 2023-05-29 17:51:37
 * @LastEditors: liuyue
 * @LastEditTime: 2023-06-02 17:37:05
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { HandleStatus } from './status'

export const alarmOptions = [
  {
    value: 0,
    label: '未处理',
  },
  {
    value: 1,
    label: '已处理',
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
    key: 'alarmName',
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
    key: 'description',
    title: '故障描述',
  },
  {
    key: 'alarmTime',
    title: '告警时间',
  },
  {
    key: 'process',
    title: '消警状态',
    render: (text: number) => <HandleStatus value={text} opt={alarmOptions} />,
  },
  {
    key: 'updateName',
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
    label: '告警名称',
    name: 'alarmName',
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
    label: '故障描述',
    name: 'description',
  },
  {
    key: 5,
    field: 'TEXT',
    label: '报警时间',
    name: 'alarmTime',
  },
  // {
  //   key: 6,
  //   field: 'TEXT',
  //   label: '恢复时间',
  //   name: 'removeAlarmTime',
  // },
  {
    key: 7,
    field: 'TEXT',
    label: '消警状态',
    name: 'processName',
  },
  {
    key: 8,
    field: 'TEXT',
    label: '操作人员',
    name: 'updateName',
  },
  {
    key: 9,
    field: 'TEXT',
    label: '操作时间',
    name: 'updateTime',
  },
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
    label: '告警名称',
    name: 'alarmName',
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
    label: '故障描述',
    name: 'description',
  },
]
