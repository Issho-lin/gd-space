import { generateMapToOptions } from '@/utils/tool'

export const TIME_DIMENSION_MAP = new Map([
  ['DAY', '按天'],
  ['MONTH', '按月'],
  ['YEAR', '按年'],
])

export const TIME_DIMENSION_OPTIONS = generateMapToOptions(TIME_DIMENSION_MAP)
