/*
 * @Author: linqibin
 * @Date: 2023-06-16 09:02:46
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-27 18:00:06
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { ResTree } from '@/api/facility/asset/expire'
import { generateMapToOptions } from '@/utils/tool'

export const _columns = [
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
    key: 'classificationIdName',
    title: '设备资产分类',
    ellipsis: true,
  },
  {
    key: 'assetPropertyName',
    title: '资产属性',
  },
]

export const ExpireStatusMap = new Map([
  [0, '未到期'],
  [1, '到期'],
])

export const ExpireStatusOpt = generateMapToOptions(ExpireStatusMap)

export const hoursOptions = new Array(24).fill(0).map((_, idx) => ({
  label: String(idx).padStart(2, '0') + ':00',
  value: String(idx).padStart(2, '0') + ':00',
}))

export const PurchaseDateMap = new Map([
  ['purchaseDate', '购置日期'],
  ['completionDate', '竣工日期'],
  ['acceptanceDate', '验收日期'],
  ['handoverDate', '移交日期'],
  ['useDate', '使用日期'],
  ['deliveryDate', '出厂日期'],
  ['deactivationDeadline', '停用截至日期'],
])

export const PurchaseDateOpt = generateMapToOptions(PurchaseDateMap)

export const ExpirationDateMap = new Map([
  ['expirationDate', '质保期'],
  ['usefulLife', '使用年限'],
])

export const ExpirationDateOpt = generateMapToOptions(ExpirationDateMap)

export function reconcileCheckedResponsive(tree: ResTree[]) {
  const result: number[][] = []
  function traverse(node: ResTree, path: number[]) {
    path.push(node.id)
    if (!!node.children?.length) {
      for (const child of node.children) {
        traverse(child, path.slice())
      }
    } else {
      console.log('path', path)
      result.push(path)
    }
  }
  for (const node of tree) {
    traverse(node, [])
  }
  return result
}
