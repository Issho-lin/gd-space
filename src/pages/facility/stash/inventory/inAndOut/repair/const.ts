/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: linqibin
 * @LastEditTime: 2023-12-14 16:21:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import dayjs from 'dayjs'

export const filtersOptions = [
  {
    value: 0,
    label: '已取消',
  },
  {
    value: 1,
    label: '待审核',
  },
  {
    value: 2,
    label: '已完成',
  },
  {
    value: 3,
    label: '不通过',
  },
  {
    value: 4,
    label: '排队中',
  },
]

export const workOrderSourceOp = [
  { label: '维修工单', value: 1 },
  { label: '巡检工单', value: 2 },
  { label: '保养工单', value: 3 },
]

export const _columns = [
  {
    key: 'requisitionType',
    title: '类型',
    render: (text: number) => (text === 1 ? '维修领用' : '维修退还'),
  },
  {
    key: 'workOrderNumber',
    title: '工单编号',
  },
  {
    key: 'applicantName',
    title: '申请人',
  },
  {
    key: 'submissionTime',
    title: '提交时间',
    render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
  {
    key: 'details',
    title: '详情描述',
  },
  {
    key: 'materialQty',
    title: '起单来源',
    render: (text: number) => {
      return text ? (text === 1 ? '内部' : '客户') : '--'
    },
  },
  {
    key: 'workOrderSource',
    title: '工单来源',
    render: (text: number) => {
      const item = workOrderSourceOp.find((v) => v.value === text)
      return item?.label
    },
  },
  {
    key: 'materialApplyNum',
    title: '申请数量',
  },
  {
    key: 'materialQty',
    title: '物料总数量',
  },
]

export function useMaterielColumns({ processStatus }: { processStatus: number }) {
  return [
    {
      key: 'materialCode',
      title: '物料编号',
    },
    {
      key: 'classificationName',
      title: '物料分类',
    },
    {
      key: 'materialName',
      title: '物料名称',
    },
    {
      key: 'isConsumablesStr',
      title: '易耗品',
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
      key: 'brandName',
      title: '品牌',
    },
    {
      key: 'storeLocation',
      title: '库位',
    },
    {
      key: 'applyNum',
      title: '申请数量',
    },
    {
      key: 'lockNum',
      title: processStatus === 1 ? '待锁定数量' : '锁定数量',
    },
    {
      key: 'outboundNum',
      title: processStatus === 1 ? '待出入库数量' : '出入库数量',
    },
    {
      key: 'status',
      title: '状态',
      render: (text: number) => {
        //0-正常，1-已取消，2-已退回
        switch (text) {
          case 0:
            return '正常'
          case 1:
            return '已取消'
          case 2:
            return '已退回'
          default:
            return '--'
        }
      },
    },
  ]
}
