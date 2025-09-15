/*
 * @Author: linqibin
 * @Date: 2023-06-14 18:04:19
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-27 15:56:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'

export const _columns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
  },
  {
    key: 'deviceNumber',
    title: '资产设备编号',
    ellipsis: true,
  },
  {
    key: 'deviceName',
    title: '资产设备名称',
    ellipsis: true,
  },
  {
    key: 'classificationName',
    title: '设备资产分类',
    ellipsis: true,
  },
]

// export const AssetStatusMap = new Map([
//   [1, '在用'],
//   [2, '闲置'],
//   [3, '报废'],
//   [4, '停用'],
// ])

// export const AssetStatusOpt = generateMapToOptions(AssetStatusMap)

export const AssetAuditStatusMap = new Map([
  [1, '待审核'],
  [2, '已通过'],
  [3, '未通过'],
])

export const AssetAuditStatusOpt = generateMapToOptions(AssetAuditStatusMap)

export const DeviceStatusMap = new Map([
  [0, '未激活'],
  [1, '在线'],
  [2, '离线'],
])

export const RunStatusMap = new Map([
  [0, '关闭'],
  [1, '开启'],
])
