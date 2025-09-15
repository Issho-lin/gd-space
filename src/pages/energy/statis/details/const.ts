/*
 * @Author: linqibin
 * @Date: 2024-06-06 15:23:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-14 18:04:44
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export enum REPORT_TYPE_ENUM {
  DAY = 'day',
  MONTH = 'month',
  YEAR = 'year',
}
export const REPORT_TYPE_NAME_MAP = new Map([
  [REPORT_TYPE_ENUM.DAY, '日'],
  [REPORT_TYPE_ENUM.MONTH, '月'],
  [REPORT_TYPE_ENUM.YEAR, '年'],
])

export const columns = [
  { key: 'dateTime', title: '时间' },
  { key: 'usedDegrees', title: '用量' },
  { key: 'cost', title: '费用' },
]
