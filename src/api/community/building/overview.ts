/*
 * @Author: liuyue
 * @Date: 2022-05-17 18:24:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:28:11
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

export type dateTypeParams = {
  type: number
}

//设备统计
export const FetchDeviceStatistic = () => {
  return GET('/platform/platformalarm/getDeviceStatistic')
}

//告警统计
export const FetchAlarmOverView = (params: dateTypeParams) => {
  return GET('/platform/platformalarm/queryAlarmOverView', params)
}

//拉取设备实时数据
export const FetchDeviceData = () => {
  return POST('/platform/ZWHLBuilding/pullDeviceData')
}

//设备分类数量
export const FetchTotalEnergyDeviceTypeDesc = (params: dateTypeParams) => {
  return GET('/platform/buildingControl/totalEnergyDeviceTypeDesc', params)
}

//能耗态势
export type EnergyViewParams = {
  type: number
  energyTypeId: number
}
export const FetchEnergyView = (params: EnergyViewParams) => {
  return GET('/platform/buildingControl/totalEnergyView', params)
}

//实时告警
export const FetchAlarmRealDataApi = () => {
  return GET('/platform/ZWHLBuilding/alarmRealData')
}
