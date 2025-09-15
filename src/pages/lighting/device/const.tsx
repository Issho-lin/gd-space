import { generateMapToOptions } from '@/utils/tool'

/*
 * @Author: linqibin
 * @Date: 2023-05-25 18:02:24
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-31 10:36:06
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const _columns = [
  {
    key: 'deviceName',
    title: '设备名称',
  },
  {
    key: 'serialNumber',
    title: '设备编码',
  },
  {
    key: 'productName',
    title: '所属产品',
  },
  {
    key: 'areaName',
    title: '空间位置',
  },
]

export const DeviceStatusMap = new Map([
  ['online', '在线'],
  ['offline', '离线'],
  ['notActive', '未激活'],
])

export const SwitchStatusMap = new Map([
  [1, '开'],
  [0, '关'],
])

export const DeviceStatusOpt = generateMapToOptions(DeviceStatusMap)
export const SwitchStatusOpt = generateMapToOptions(SwitchStatusMap)

export const elecHistoryColumns = [
  {
    key: 'meterReadingTime',
    title: '日期时间',
  },
  {
    key: 'areaName',
    title: '区域',
  },
  {
    key: 'hourKwh',
    title: '该小时能耗',
  },
  {
    key: 'totalKwh',
    title: '累计能耗',
  },
]
