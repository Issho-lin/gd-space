import { generateMapToOptions } from '@/utils/tool'

/*
 * @Author: linqibin
 * @Date: 2023-05-25 18:06:12
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-14 16:10:13
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export const SpecsListConditionOpt = [
  { value: '>', label: '>' },
  { value: '=', label: '=' },
  { value: '<', label: '<' },
  { value: '>=', label: '>=' },
  { value: '<=', label: '<=' },
  { value: '!=', label: '!=' },
]

export const ConditionMap = {
  '>': '大于',
  '=': '等于',
  '<': '小于',
  '>=': '大于等于',
  '<=': '小于等于',
  '!=': '不等于',
}

export const SpecsConditionOpt = [{ value: '=', label: '=' }]

export enum SpecsType {
  'INT',
  'FLOAT',
  'DOUBLE',
  'TEXT',
  'DATE',
  'ARRAY',
}
export enum SpecsListType {
  'ENUM',
  'BOOL',
  'STRUCT',
}
export const SpecsMap = new Set(['INT', 'FLOAT', 'DOUBLE', 'TEXT', 'DATE', 'ARRAY'])
export const SpecsListMap = new Set(['ENUM', 'BOOL', 'STRUCT'])

export const DEVICE_STATUS_MAP = new Map([
  ['ON', '上线'],
  ['OFF', '下线'],
  ['ALL', '上下线'],
])

export const DEVICE_STATUS_OPTIONS = generateMapToOptions(DEVICE_STATUS_MAP)
