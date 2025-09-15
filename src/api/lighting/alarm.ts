/*
 * @Author: liuyue
 * @Date: 2023-06-02 15:39:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 15:30:21
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { GET } from '@/utils/request'

export type LightingWarningPage = {
  alarmName?: string
  pageNum: number
  pageSize: number
  projectId: number
}
/** 故障告警-分页 */
export const fetchLightingWarningPageApi = (params: LightingWarningPage) => {
  return GET('/platform/effLightWarningInfo/page', params)
}

/** 消警处理 */
export const removeLightingWarningApi = (params: { warningId: number }) => {
  return GET('/platform/effLightWarningInfo/removeWarning', params)
}
