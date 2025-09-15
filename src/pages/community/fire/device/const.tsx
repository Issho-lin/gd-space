/*
 * @Author: linqibin
 * @Date: 2022-12-21 14:58:58
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-26 10:16:20
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { DeviceStatusSpan, HandleStatusSpan } from './status'
// import type { FireDeviceType } from '@/api/community/fire/device'

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
  },
  {
    key: 'systemTypeName',
    title: '系统类型',
  },
  {
    key: 'systemName',
    title: '系统名称',
  },
  {
    key: 'devTypeName',
    title: '设备类型',
  },
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'deviceCode',
    title: '设备编号',
  },
  {
    key: 'location',
    title: '设备安装地址',
    ellipsis: true,
    // render: (location: string, record: FireDeviceType) => {
    //   return record.buildingName + record.drawingName + location
    // }
  },
  {
    key: 'supplierName',
    title: '厂商',
  },
  {
    key: 'devStatus',
    title: '设备状态',
    render: (status: number) => {
      return <DeviceStatusSpan status={+status} />
    },
  },
]

export const initDetailData = [
  {
    label: '项目名称',
    value: '--',
  },
  {
    label: '设备名称',
    value: '--',
  },
  {
    label: '设备状态',
    value: '--',
  },
  {
    label: '设备编号',
    value: '--',
  },
  {
    label: '设备类型',
    value: '--',
  },
  {
    label: '系统名称',
    value: '--',
  },
  {
    label: '系统类型',
    value: '--',
  },
  {
    label: '更新时间',
    value: '--',
  },
  {
    label: '创建时间',
    value: '--',
  },
  {
    label: '创建人',
    value: '--',
  },
  {
    label: '经纬度',
    value: '--',
  },
  {
    label: '楼层',
    value: '--',
  },
  {
    label: '设备安装地址',
    value: '--',
  },
]

export const DeviceStatus = [
  { label: '正常', value: 1 },
  { label: '离线', value: 2 },
  { label: '故障', value: 3 },
  { label: '失联', value: 4 },
]

export const warningColumns = [
  {
    key: 'devTypeName',
    title: '设备名称',
  },
  {
    key: 'devStatusDes',
    title: '设备状态描述',
  },
  {
    key: 'devHandleState',
    title: '设备处理状态',
    render: (status: string) => <HandleStatusSpan status={status} />,
  },
  {
    key: 'createTime',
    title: '发生时间',
  },
]
