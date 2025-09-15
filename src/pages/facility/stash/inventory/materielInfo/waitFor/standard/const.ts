/*
 * @Author: linqibin
 * @Date: 2023-08-01 17:10:09
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-23 17:25:41
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'

// 补料状态 0-待补料,1-已补料 2-已入库
export const SUPPLEMENT_STATUS_MAP = new Map([
  [0, '待补料'],
  [1, '已补料'],
  [2, '入库中'],
  [3, '已入库'],
])

export const SUPPLEMENT_STATUS_OPTIONS = generateMapToOptions(SUPPLEMENT_STATUS_MAP)

export const _columns = [
  {
    key: 'materialName',
    title: '物料名称',
  },
  {
    key: 'materialSpecs',
    title: '规格',
  },
  {
    key: 'applyNum',
    title: '申请人数',
  },
  {
    key: 'applyQty',
    title: '总需求数',
  },
  {
    key: 'arrivalTime',
    title: '最近预计到货时间',
  },
  {
    key: 'status',
    title: '状态',
    render: (v: number) => SUPPLEMENT_STATUS_MAP.get(v),
  },
]

export const detailColumns = [
  // {
  //   key: 'applicantName',
  //   title: '申请人（工号）',
  //   render: (_v: any, record: any) => {
  //     if (!record.applicantName && !record.applicantCode) {
  //       return '--'
  //     }
  //     if (!record.applicantName) {
  //       return `（${record.applicantCode}）`
  //     }
  //     if (!record.applicantCode) {
  //       return record.applicantName
  //     }
  //     return record.applicantName + `（${record.applicantCode}）`
  //   },
  // },
  {
    key: 'createByName',
    title: '申请人（工号）',
  },
  {
    key: 'applyQty',
    title: '需求数量',
  },
  {
    key: 'createTime',
    title: '申请时间',
  },
  {
    key: 'arrivalTime',
    title: '预计到货时间',
  },
  {
    key: 'remarks',
    title: '备注',
    ellipsis: true,
  },
]

export const inStoreColumns = [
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
