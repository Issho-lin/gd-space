/*
 * @Author: linqibin
 * @Date: 2023-10-29 16:53:57
 * @LastEditors: linqibin
 * @LastEditTime: 2023-10-29 17:45:35
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { MaintenanceStandard } from '@/api/facility'
import { generateMapToOptions } from '@/utils/tool'
export const INPUT_TYPE_MAP = new Map([
  [1, '判断'],
  [2, '数值'],
  [3, '文本'],
  [4, '拍图'],
])
/** 输入类型 */
export const INPUT_TYPE_OPTIONS = generateMapToOptions(INPUT_TYPE_MAP)
export const ISREQUIRED_MAP = new Map([
  [0, '否'],
  [1, '是'],
])
/** 输入类型 */
export const ISREQUIRED_OPTIONS = generateMapToOptions(ISREQUIRED_MAP)
export const PERIOD_MAP = new Map([
  [1, '半月'],
  [2, '月度'],
  [3, '季度'],
  [4, '半年度'],
  [5, '年度'],
])
/** 输入类型 */
export const PERIOD_OPTIONS = generateMapToOptions(PERIOD_MAP)
export const stdColumns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
  },
  {
    key: 'assetClassificationName',
    title: '资产品类',
    ellipsis: true,
  },
  {
    key: 'content',
    title: '标准详情',
    ellipsis: true,
  },
]
export const stdItemColumns = [
  {
    key: 'projectName',
    title: '项目名称',
    ellipsis: true,
  },
  {
    key: 'assetClassificationName',
    title: '资产品类',
    ellipsis: true,
  },
  {
    key: 'name',
    title: '检查项名称',
    ellipsis: true,
  },
  {
    key: 'period',
    title: '保养周期',
    render: (v: number) => PERIOD_MAP.get(v),
  },
  {
    key: 'inputType',
    title: '输入类型',
    ellipsis: true,
    render: (n: number) => INPUT_TYPE_MAP.get(n),
  },
  {
    key: 'inputParams',
    title: '输入参数',
    ellipsis: true,
    render: (
      params: {
        judgeOption: string
        judgeNormal: string
        min: number
        max: number
        check: string
        require: 0 | 1
      },
      record: MaintenanceStandard.ResMaintenanceStdItemPages,
    ) => {
      if (record?.inputType === 1) {
        return `正常值:${params?.judgeNormal}`
      }
      if (record?.inputType === 2) {
        return `${params?.min}-${params?.max}`
      }
      if (record?.inputType === 3 || record?.inputType === 4) {
        if (params?.check) {
          return `检查项:${params?.check}(${params?.require ? '必填' : '非必填'})`
        } else {
          return `检查项:(${params?.require ? '必填' : '非必填'})`
        }
      }
      return null
    },
  },
]
