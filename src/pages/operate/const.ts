/*
 * @Author: linqibin
 * @Date: 2023-09-20 08:50:46
 * @LastEditors: linqibin
 * @LastEditTime: 2023-09-20 09:32:52
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { generateMapToOptions } from '@/utils/tool'

export const WORK_LEVEL_MAP = new Map([
  [1, '紧急'],
  [2, '重要'],
  [3, '一般'],
  [4, '低'],
])

export const WORK_LEVEL_OPTIONS = generateMapToOptions(WORK_LEVEL_MAP)
