/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:37:32
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-07 10:30:15
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import dayjs from 'dayjs'
// import ValidStatusSpan from './valid'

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

export const alarmLevelOptions = [
  {
    value: 'DANGER',
    label: '危险',
  },
  {
    value: 'MAJOR',
    label: '重要',
  },
  {
    value: 'MINOR',
    label: '次要',
  },
  {
    value: 'WARN',
    label: '警告',
  },
  {
    value: 'UNSURE',
    label: '不确定',
  },
]

export const WARNING_SOURCE_MAP = new Map([
  [1, '系统告警'],
  [2, '联动告警'],
])

export function useColumns(isInvadeAlarm: boolean) {
  let _columns: any[] = []
  if (isInvadeAlarm) {
    _columns = [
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
        sorter: true,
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
        sorter: true,
        render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
      },
      {
        key: 'statusName',
        title: '消警状态',
        render: (text: number, record: any) => {
          if (isInvadeAlarm) {
            return alarmOptions.filter((item) => item.value === record.handlingStatus)[0]?.label
          } else {
            return text
          }
        },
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
  } else {
    _columns = [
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
        sorter: true,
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
        sorter: true,
        render: (v: string) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
      },
      {
        key: 'statusName',
        title: '消警状态',
        render: (text: number, record: any) => {
          if (isInvadeAlarm) {
            return alarmOptions.filter((item) => item.value === record.handlingStatus)[0]?.label
          } else {
            return text
          }
        },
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
  }

  return _columns
}

export const _detailData = [
  {
    label: '项目名称',
    value: 'projectName',
  },
  {
    label: '告警名称',
    value: 'name',
  },
  {
    label: '告警设备',
    value: 'deviceName',
  },
  {
    label: '设备地址',
    value: 'installAddress',
  },
  {
    label: '告警时间',
    value: 'alarmTime',
  },
  {
    label: '告警等级',
    value: 'alarmLevel',
  },
  // {
  //   label: '消息接收人',
  //   value: 'msgRecipients',
  // },
  {
    label: '消警状态',
    value: 'statusName',
  },
  {
    label: '告警内容',
    value: 'content',
  },
  {
    label: '现场画面',
    value: 'alarmPicUrl',
  },
]

export const InvadeDetailData = [
  {
    label: '项目名称',
    value: 'projectName',
  },
  {
    label: '告警名称',
    value: 'name',
  },
  {
    label: '告警设备',
    value: 'deviceName',
  },
  {
    label: '设备地址',
    value: 'installAddress',
  },
  {
    label: '告警时间',
    value: 'alarmTime',
  },
  {
    label: '告警等级',
    value: 'alarmLevel',
  },

  // {
  //   label: '消息接收人',
  //   value: 'msgRecipients',
  // },
  {
    label: '消警状态',
    value: 'statusName',
  },
  {
    label: '告警内容',
    value: 'content',
  },
  {
    label: '现场画面',
    value: 'alarmPicUrl',
  },
]
