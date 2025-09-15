/*
 * @Author: linqibin
 * @Date: 2022-12-20 09:31:16
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:29:00
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { GET } from '@/utils/request'

export type alarmListParams = {
  projectId?: number
  startTime?: string
  endTime?: string
  searchKey?: string
}
/**
 * 消防告警记录分页查询
 */
export const fetchFireAlarmListApi = (params: alarmListParams) => {
  return GET<{
    total: number
    data: any[]
  }>('/platform/fireWarn/page', params)
}

/**
 * 消防告警记录详情
 */
export const fetchFireAlarmDetailApi = (params: { warnId: number }) => {
  return GET('/platform/fireWarn/page', params)
}
