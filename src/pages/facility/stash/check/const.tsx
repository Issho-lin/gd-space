/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-21 14:51:29
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Input } from 'antd'

export const _columns = [
  {
    key: 'storehouseName',
    title: '盘点仓库',
  },
  {
    key: 'planName',
    title: '计划名称',
  },
  {
    key: 'startDate',
    title: '计划开始时间',
  },
  {
    key: 'endDate',
    title: '计划结束时间',
  },
  {
    key: 'inventoryTypeName',
    title: '盘点类型',
  },
  {
    key: 'inventoryModeName',
    title: '盘点方式',
  },
  {
    key: 'creatorName',
    title: '创建人（工号）',
    render: (text: number, record: { creatorCode: string }) =>
      text + '(' + record?.creatorCode + ')',
  },
  {
    key: 'createTime',
    title: '创建时间',
  },
  {
    key: 'planStatusName',
    title: '计划状态',
  },
  {
    key: 'planApproveStatusName',
    title: '审批状态',
  },
]

export function useCheckColumns(inventoryNumChange: any) {
  return [
    {
      key: 'materialCode',
      title: '物料编码',
    },
    {
      key: 'materialClassificationName',
      title: '物料分类',
    },
    {
      key: 'materialName',
      title: '物料名称',
    },
    {
      key: 'materialSpecs',
      title: '规格',
    },
    {
      key: 'unitOfMeasName',
      title: '单位',
    },
    {
      key: 'brand',
      title: '品牌',
    },
    {
      key: 'storeLocation',
      title: '库位',
    },
    {
      key: 'inventoryQty',
      title: '盘点数量',
      render: (text: number, record: { inventoryQty: number }) => {
        return (
          <Input
            value={text}
            onChange={(e) => inventoryNumChange(e, record)}
            type="number"
            min={1}
          />
        )
      },
    },
  ]
}

export function useColumns(data: any) {
  const basic = [
    {
      key: 'materialCode',
      title: '物料编码',
    },
    {
      key: 'materialClassificationName',
      title: '物料分类',
    },
    {
      key: 'materialName',
      title: '物料名称',
    },
    {
      key: 'materialSpecs',
      title: '规格',
    },
    {
      key: 'unitOfMeasName',
      title: '单位',
    },
    {
      key: 'brand',
      title: '品牌',
    },
    {
      key: 'storeLocation',
      title: '库位',
    },
  ]

  let columns: any = basic

  if (data?.planApproveStatus === 0 && data?.isApprover === 1) {
    //待审核状态
    columns = [
      ...basic,
      {
        key: 'stockQty',
        title: '库存数量',
      },
      {
        key: 'inventoryQty',
        title: '盘点数量',
      },
      {
        key: 'qtyVarianceDesc',
        title: '数量差异',
      },
    ]
  }

  if (
    (data?.planStatus === 1 && data?.planApproveStatus === null && data?.isCheckedBy === 1) ||
    data?.planStatus === 2
  ) {
    //已完成状态或者盘点状态
    columns = [
      ...basic,
      {
        key: 'inventoryQty',
        title: '盘点数量',
      },
    ]
  }
  return columns
}

export const checkColumns = [
  {
    key: 'stockQty',
    title: '库存总数',
  },
  // {
  //   key: '2',
  //   title: '库存总金额',
  // },
  {
    key: 'inventoryQty',
    title: '盘点总数',
  },
  // {
  //   key: '4',
  //   title: '盘点总金额',
  // },
  {
    key: 'inventoryQtyAccuracy',
    title: '盘点数量准确率',
  },
  // {
  //   key: '6',
  //   title: '盘点金额准确率',
  // },
]
