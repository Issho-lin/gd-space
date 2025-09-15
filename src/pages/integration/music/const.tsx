/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:37:32
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-21 11:01:33
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import DeviceStatusSpan from './status'
import { SubDevStatusSpan } from '@/pages/integration/common/status'

/** 故障报警 */
export const DeviceStatusOpt = [
  {
    label: '未激活',
    value: 0,
  },
  {
    label: '在线',
    value: 1,
  },
  {
    label: '离线',
    value: 2,
  },
  {
    label: '故障',
    value: 3,
  },
]
/** 运行状态 */
export const RunStatusOpt = [
  {
    label: '运行',
    value: 1,
  },
  {
    label: '关闭',
    value: 0,
  },
  {
    label: '告警',
    value: 2,
  },
]

export const createColumns = (_columns: any[]) => {
  return [
    {
      key: 'projectName',
      title: '项目名称',
    },
    {
      key: 'deviceName',
      title: '设备名称',
    },
    {
      key: 'deviceId',
      title: '设备编号',
      ellipsis: true,
    },
    {
      key: 'position',
      title: '设备位置',
    },
    ..._columns,
    {
      key: 'runStatusDes',
      title: '运行状态',
    },
    {
      key: 'deviceStatus',
      title: '设备状态',
      render: (text: number) => <DeviceStatusSpan status={text} options={DeviceStatusOpt} />,
    },
  ]
}
export const devColumns = [
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'deviceId',
    title: '设备id',
  },
  {
    key: 'deviceStatus',
    title: '设备状态',
    width: 120,
    render: (text: number) => <SubDevStatusSpan status={text} opt={DeviceStatusOpt} />,
  },
]
