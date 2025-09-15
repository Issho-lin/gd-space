/*
 * @Author: linqibin
 * @Date: 2024-12-30 17:18:27
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-30 17:20:20
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'

export const TIME_DIMENSION_MAP = new Map([
  ['DAY', '按天'],
  ['WEEK', '按周'],
  ['MONTH', '按月'],
  ['QUARTER', '按季度'],
  ['YEAR', '按年'],
])

export const TIME_DIMENSION_OPTIONS = generateMapToOptions(TIME_DIMENSION_MAP)
