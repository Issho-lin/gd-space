/*
 * @Author: liuyue
 * @Date: 2023-02-27 14:19:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 12:00:54
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { GET } from '@/utils/request'

/**
 * 总电量-饼图
 */
export type fetchTotalStatisticsParams = {
  projectId: number
  type: number
  time: string
}

export const fetchTotalStatisticsApi = (params: fetchTotalStatisticsParams) => {
  return GET('/platform/ibmsEnergy/totalStatistics', params)
}

/**
 *总电量-分时折线图
 */

export const fetchTimeStatisticsApi = (params: fetchTotalStatisticsParams) => {
  return GET('/platform/ibmsEnergy/timeStatistics', params)
}

/**
 * 分电量-饼图
 */
export type fetchDeviceGroupParams = {
  projectId: number
  type: number
  businessCode: string
}

export const fetchDeviceGroupApi = (params: fetchDeviceGroupParams) => {
  return GET('/platform/ibmsEnergy/deviceGroup', params)
}

/**
 * 分电量-设备分时统计
 */
export type fetchDeviceTimeStatisticsParams = {
  projectId: number
  type: number
  businessCode: string
}

export const fetchDeviceTimeStatisticsApi = (params: fetchDeviceTimeStatisticsParams) => {
  return GET('/platform/ibmsEnergy/deviceTimeStatistics', params)
}
