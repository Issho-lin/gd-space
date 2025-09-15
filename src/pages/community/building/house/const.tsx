/*
 * @Author: linqibin
 * @Date: 2022-05-13 17:11:50
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-30 16:08:52
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { DeviceStatusSpan } from '@/components'

export const _columns = [
  {
    key: 'deviceName',
    title: '设备名称',
    ellipsis: true,
  },
  {
    key: 'collectData',
    title: '在线状态',
    render: (data: string) => <DeviceStatusSpan status={data === '1.0' ? 1 : 2} />,
  },
  {
    key: 'deviceTypeName',
    title: '产品类型',
    render: (text: string, record: { paramName: string }) => {
      return `${record.paramName}/${text}`
    },
  },
  {
    key: 'areaName',
    title: '设备房间',
  },
  {
    key: 'createTime',
    title: '创建时间',
  },
]

export const allColumns = [
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'deviceId',
    title: '设备ID',
  },
  {
    key: 'areaName',
    title: '设备房间',
  },
  {
    key: 'deviceStatus',
    title: '在线状态',
    render: (status: number) => <DeviceStatusSpan status={status} />,
  },
]
