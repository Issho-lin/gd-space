/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:37:32
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-23 09:16:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 *
 */

import ValidStatusSpan from '../alarm/valid'
import { SubDevStatusSpan } from '../../common/status'
import dayjs from 'dayjs'

export const deviceOptions = [
  {
    value: 0,
    label: '未激活',
  },
  {
    value: 1,
    label: '在线',
  },
  {
    value: 2,
    label: '离线',
  },
  {
    value: 3,
    label: '故障',
  },
]

export const runOptions = [
  {
    value: 0,
    label: '关闭',
  },
  {
    value: 1,
    label: '运行',
  },
  {
    value: 2,
    label: '故障',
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
    ellipsis: true,
  },
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'deviceId',
    title: '设备编码',
    ellipsis: true,
  },
  {
    key: 'subCategoryName',
    title: '所属产品',
    ellipsis: true,
  },
  {
    key: 'position',
    title: '设备位置',
    ellipsis: true,
  },
  {
    key: 'deviceStatus',
    title: '设备状态',
    ellipsis: true,
    render: (value: number) => <SubDevStatusSpan status={value} opt={deviceOptions} />,
  },
  {
    key: 'upRunStatus',
    title: '上下行状态',
    ellipsis: true,
    render: (v: number, record: any) => {
      if (record.upRunStatus === '无效' && record.downRunStatus === '无效') {
        return '无效'
      }
      if (record.upRunStatus === '电梯上行') {
        return '电梯上行'
      }
      if (record.downRunStatus === '电梯下行') {
        return '电梯下行'
      }
      return '未知'
    },
  },
  {
    key: 'fireProtectionStatus',
    title: '消防状态',
  },
  {
    key: 'lockStatus',
    title: '锁梯状态',
  },
  {
    key: 'runStatus',
    title: '运行状态',
    ellipsis: true,
    render: (text: number) => <ValidStatusSpan status={text} options={runOptions} />,
  },
  {
    key: 'createTime',
    title: '创建时间',
    ellipsis: true,
  },
]

export const _alarmColumns = [
  {
    key: 'name',
    title: '告警名称',
  },
  // {
  //   key: 'grade',
  //   title: '告警等级',
  //   render: (text: number) => <ValidStatusSpan status={text} options={alarmTypeOptions} />,
  // },
  // {
  //   key: 'alarmData',
  //   title: '警告值',
  // },
  {
    key: 'alarmTime',
    title: '警告时间',
    render: (v: string) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
  {
    key: 'removeAlarmTime',
    title: '恢复时间',
    render: (v: string) => (v ? dayjs(v).format('YYYY-MM-DD HH:mm:ss') : '--'),
  },
]

export const detailData = [
  {
    key: 1,
    field: 'TEXT',
    label: '项目名称',
    name: 'projectName',
  },
  {
    key: 2,
    field: 'TEXT',
    label: '设备名称',
    name: 'deviceName',
  },
  {
    key: 3,
    field: 'TEXT',
    label: '设备编码',
    name: 'deviceId',
  },
  {
    key: 4,
    field: 'TEXT',
    label: '设备位置',
    name: 'position',
  },
  {
    key: 5,
    field: 'TEXT',
    label: '设备厂家',
    name: 'supplierName',
  },
  {
    key: 6,
    field: 'TEXT',
    label: '所属产品',
    name: 'productName',
  },
]
