/*
 * @Author: linqibin
 * @Date: 2022-04-02 10:01:37
 * @LastEditors: linqibin
 * @LastEditTime: 2022-04-24 11:08:33
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { DeviceStatusSpan } from '@/components'

export const DetailData = [
  {
    key: 'deviceName',
    label: '设备名称',
  },
  {
    key: 'deviceId',
    label: '设备ID',
  },
  {
    key: 'spaceName',
    label: '安装位置',
  },
  {
    key: 'projectName',
    label: '项目名称',
  },
]

export const TableColumns = [
  {
    key: 'devId',
    title: '设备ID',
    width: 100,
  },
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'spaceName',
    title: '安装位置',
  },
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'deviceStatus',
    title: '设备状态',
    ellipsis: true,
    width: 90,
    render: (status: number) => <DeviceStatusSpan status={status} />,
  },
]
