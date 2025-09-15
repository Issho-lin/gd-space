/*
 * @Author: linqibin
 * @Date: 2024-10-31 16:33:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-11 11:19:00
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { generateMapToOptions } from '@/utils/tool'
import dayjs from 'dayjs'

export const STADIUM_CATEGORY_TYPE_MAP = new Map([
  [1, '球类项目'],
  [2, '健身项目'],
  [3, '水上运动'],
])

export const STADIUM_CATEGORY_TYPE_OPTIONS = generateMapToOptions(STADIUM_CATEGORY_TYPE_MAP)

export const _columns = [
  {
    key: 'categoryType',
    title: '场馆项目类型',
    render: (v: number) => STADIUM_CATEGORY_TYPE_MAP.get(v),
  },
  { key: 'categoryName', title: '场馆项目名称', ellipsis: true },
  { key: 'creatorName', title: '创建人' },
  {
    key: 'createTime',
    title: '创建时间',
    render: (v: number) => dayjs(v).format('YYYY-MM-DD HH:mm:ss'),
  },
]
