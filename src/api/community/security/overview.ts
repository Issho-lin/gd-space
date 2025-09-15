/*
 * @Author: liuyue
 * @Date: 2022-04-20 10:27:20
 * @LastEditors: liuyue
 * @LastEditTime: 2022-04-21 16:34:07
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export const fetchDayStatisticApi = () => {
  return GET('/platform/videoOverview/dayStatistic')
}

export type FetchTypeParams = {
  type: number
}

export const fetchVideoEventApi = (params: FetchTypeParams) => {
  return GET('/platform/videoOverview/videoEvent', params)
}

export const fetchJobExceptionApi = (params: FetchTypeParams) => {
  return GET('/platform/videoOverview/jobException', params)
}

export const fetchPatrolCountApi = (params: FetchTypeParams) => {
  return GET('/platform/videoOverview/patrolCount', params)
}

export const fetchVideoEventCircleApi = (params: FetchTypeParams) => {
  return GET('/platform/videoOverview/videoEventCircle', params)
}
