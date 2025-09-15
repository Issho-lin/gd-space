import { DatePicker, Input } from 'antd'
import dayjs from 'dayjs'

/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-21 14:50:06
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

export const inOutBoundStatusOption = [
  //0-草稿,1-待审核,3-已完成,4-不通过,5-已关闭,6-排队中,7-待锁库,8-待出库,9-已取消
  {
    value: 0,
    label: '草稿',
  },
  {
    value: 1,
    label: '待审核',
  },
  {
    value: 3,
    label: '已完成',
  },
  {
    value: 4,
    label: '不通过',
  },
  {
    value: 5,
    label: '已关闭',
  },
  {
    value: 6,

    label: '排队中',
  },
  {
    value: 7,
    label: '待锁库',
  },
  {
    value: 8,
    label: '待出库',
  },
  {
    value: 9,
    label: '已取消',
  },
]

export const _columns = [
  {
    key: 'inOutBoundTypeName',
    title: '类型',
  },
  {
    key: 'storehouseName',
    title: '入库仓库',
  },
  {
    key: 'materialTotal',
    title: '申购总数量',
  },
  {
    key: 'employeeName',
    title: '采购人（工号）',
    render: (_text: string, record: any) => {
      return record.employeeName + '(' + record.employeeCode + ')'
    },
  },
  {
    key: 'createByName',
    title: '申请人（工号）',
    render: (_text: string, record: any) => {
      return record.createByName + '(' + record.createByCode + ')'
    },
  },
  {
    key: 'updateTime',
    title: '提交时间',
    render: (text: string) => {
      return text ? dayjs(text).format('YYYY-MM-DD HH:mm:ss') : ''
    },
  },
]

export const addColumns = [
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
    key: 'unitName',
    title: '单位',
  },
  {
    key: 'brand',
    title: '品牌',
  },
]

export const detailColumns = [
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
    key: 'isConsumables',
    title: '易耗品',
    render: (text: number) => (text === 1 ? '是' : '否'),
  },
  {
    key: 'materialSpecs',
    title: '规格',
  },
  {
    key: 'unitName',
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
  // {
  //   key: 'stockQty',
  //   title: '可用库存',
  // },
  {
    key: 'inOutBoundQty',
    title: '入库数量',
  },
]

export const addMaterialColumns = [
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
    key: 'storeLocation',
    title: '库位',
  },
  {
    key: 'inOutBoundQty',
    title: '入库数量*',
  },
  {
    key: 'dueTime',
    title: '到期时间',
  },
]

export function useInAddColumns(inventoryNumChange: any) {
  return [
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
      key: 'storeLocation',
      title: '库位',
      render: (text: number, record: { inventoryQty: number }) => {
        return (
          <Input
            value={text}
            onChange={(e) => inventoryNumChange(e.target.value, record, 'storeLocation')}
            style={{ width: 90 }}
            maxLength={10}
          />
        )
      },
    },
    {
      key: 'inOutBoundQty',
      title: '入库数量*',
      render: (text: number, record: { inventoryQty: number }) => {
        return (
          <Input
            value={text}
            onChange={(e) =>
              inventoryNumChange(parseInt(e.target.value?.slice(0, 6), 10), record, 'inOutBoundQty')
            }
            style={{ width: 90 }}
            type="number"
            maxLength={4}
            min={1}
          />
        )
      },
    },
    {
      key: 'dueTime',
      title: '到期时间',
      render: (_text: number, record: { inventoryQty: number }) => {
        return (
          <DatePicker
            style={{ width: 120 }}
            onChange={(e) => inventoryNumChange(dayjs(e).format('YYYY-MM-DD'), record, 'dueTime')}
            allowClear={false}
          />
        )
      },
    },
  ]
}
