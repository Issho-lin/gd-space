/*
 * @Author: liuyue
 * @Date: 2023-06-02 15:39:50
 * @LastEditors: liuyue
 * @LastEditTime: 2023-06-05 09:49:26
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

export type Trend = {
  // projectId: number
  startTime?: string
  endTime?: string
  statType?: number
  timeType?: string
  statDay?: string
  statStartDay?: string
  statEndDay?: string
}
/** 能耗分析-趋势分析 */
export const fetchTrendApi = (params: Trend) => {
  return POST('/platform/effLightElectricityMeterData/trendStat', params, 'json', { __NO_SURVEY__: true })
}

/** 能耗分析-同比分析 */
export const fetchYearApi = (params: { year: string }) => {
  return GET('/platform/effLightElectricityMeterData/sameComparisonAnalysis', params)
}

export type Moon = {
  analysisDimension?: string
  analysisDate?: string
  analysisStartDate?: string
  analysisEndDate?: string
}
/**能耗分析-环比分析 */
export const fetchMoonApi = (params: Moon) => {
  return GET('/platform/effLightElectricityMeterData/qoqAnalysis', params)
}
