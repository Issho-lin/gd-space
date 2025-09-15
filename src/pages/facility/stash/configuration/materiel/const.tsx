/*
 * @Author: linqibin
 * @Date: 2023-06-14 18:04:19
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-10 17:51:15
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

export const _columns = [
  {
    key: 'materialCode',
    title: '物料编码',
    ellipsis: true,
  },
  {
    key: 'materialClassificationName',
    title: '物料分类',
    ellipsis: true,
  },
  {
    key: 'isSpareParts',
    title: '是否备品备件',
    ellipsis: true,
    align: 'center',
    render: (is: number) => (is ? '是' : '否'),
  },
  {
    key: 'materialName',
    title: '物料名称',
    ellipsis: true,
  },
  {
    key: 'materialSpecs',
    title: '规格',
    ellipsis: true,
  },
  {
    key: 'unitName',
    title: '单位',
    ellipsis: true,
  },
  {
    key: 'brand',
    title: '品牌',
    ellipsis: true,
  },
  {
    key: 'replaceCycle',
    title: '更换周期',
    ellipsis: true,
  },
]
