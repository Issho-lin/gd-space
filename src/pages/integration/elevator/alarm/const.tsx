/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:37:32
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-28 10:21:54
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import dayjs from 'dayjs'

// import ValidStatusSpan from './valid'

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

export const extra = [
  // {
  //   key: 'projectName',
  //   title: '项目名称',
  // },
  // {
  //   key: 'name',
  //   title: '告警名称',
  // },
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'installAddress',
    title: '设备位置',
  },
  // {
  //   key: 'alarmData',
  //   title: '上报值',
  // },
  // {
  //   key: 'grade',
  //   title: '告警等级',
  //   render: (text: number) => <ValidStatusSpan status={text} options={alarmTypeOptions} />,
  // },
  {
    key: 'alarmTime',
    title: '告警时间',
    render: (v: string) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
  {
    key: 'statusName',
    title: '告警状态',
    // render: (text: number) => <ValidStatusSpan status={text} options={alarmOptions} />,
  },
  {
    key: 'removeAlarmTime',
    title: '恢复时间',
    render: (v: string) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
]

export const _detailData = [
  {
    label: '项目名称',
    value: 'projectName',
  },
  {
    label: '告警设备',
    value: 'deviceName',
  },
  {
    label: '告警时间',
    value: 'alarmTime',
  },
  {
    label: '设备地点',
    value: 'installAddress',
  },
  // {
  //   label: '告警等级',
  //   value: 'gradeName',
  // },
  // {
  //   label: '上报值',
  //   value: 'alarmData',
  // },
  // {
  //   label: '现场画面',
  //   value: 'alarmPicUrl',
  // },
  // {
  //   label: '消息接收人',
  //   value: 'msgRecipients',
  // },
  {
    label: '消警状态',
    value: 'statusName',
  },
  {
    label: '恢复时间',
    value: 'removeAlarmTime',
  },
]
