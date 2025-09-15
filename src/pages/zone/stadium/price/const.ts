import { generateMapToOptions } from '@/utils/tool'

export const DTAE_FILTER_MAP = new Map([
  [0, '全选'],
  [-1, '全不选'],
  [8, '周末'],
  [9, '节假日'],
  [1, '周一'],
  [2, '周二'],
  [3, '周三'],
  [4, '周四'],
  [5, '周五'],
  [6, '周六'],
  [7, '周日'],
])

export const SCHEME_SETTING_MAP = new Map([
  [0, '不设'],
  [1, '1. 默认方案'],
  [2, '2. 节假日方案'],
  [3, '3. 周末方案'],
  [4, '4. 活动方案'],
])

export const DTAE_FILTER_OPTIONS = generateMapToOptions(DTAE_FILTER_MAP)

export const SCHEME_SETTING_OPTIONS = generateMapToOptions(SCHEME_SETTING_MAP)
