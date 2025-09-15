/*
 * @Author: linqibin
 * @Date: 2023-01-09 14:56:42
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-10 09:47:30
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'

export const RUN_STATUS_MAP = new Map([
  [0, '关'],
  [1, '开'],
])

export const RUN_STATUS_OPTIONS = generateMapToOptions(RUN_STATUS_MAP)

export const DEVICE_STATUS_MAP = new Map([
  [1, '在线'],
  [2, '离线'],
])

export const DEVICE_STATUS_OPTIONS = generateMapToOptions(DEVICE_STATUS_MAP)

export const _columns = [
  {
    key: 'loopName',
    title: '回路名称',
  },
  {
    key: 'loopAddress',
    title: '详细地址',
  },
  {
    key: 'status',
    title: '状态',
    render: (value: number) => {
      return RUN_STATUS_MAP.get(value)
    },
  },
  {
    key: 'deviceStatus',
    title: '在离线状态',
    render: (value: number) => {
      return DEVICE_STATUS_MAP.get(value)
    },
  },
]

export const dataSource = [
  {
    id: '1',
    name: '火灾报警控制器',
    address: '综合楼F28-43321强电井',
    status: '开',
  },
]
