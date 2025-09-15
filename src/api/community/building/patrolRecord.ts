/*
 * @Author: liuyue
 * @Date: 2022-05-12 14:24:00
 * @LastEditors: liuyue
 * @LastEditTime: 2022-06-07 16:30:04
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

export type OneClickInspectionParams = {
  systemProjectId: any
}

//一键巡检
export const dispatchOneClickInspection = (params: OneClickInspectionParams) => {
  return GET('/platform/inspectionrecord/oneClickInspection', params)
}

export type FetchInspectionItemInfoParams = {
  data: {
    systemProjectId: any
    inspectionDate: string
  }
}

//巡检记录左侧列表
export const FetchInspectionItemInfo = (params: FetchInspectionItemInfoParams) => {
  return POST('/platform/inspectionrecord/queryInspectionItemInfo', params, 'json', { __NO_SURVEY__: true })
}

export type FetchInspectionPageType = {
  pageNum: number
  pageSize: number
  inspectionRecordId: any
  status: any
}

//分页查询巡检报告
export const FetchInspectionPage = (params: FetchInspectionPageType) => {
  return GET('/platform/inspectionreport/page', params)
}

export type FetchTotalInspectionDeviceParams = {
  inspectionRecordId: number
}

//巡检报告数量统计-列表头部设备数量、检查项、异常项
export const FetchTotalInspectionDevice = (params: FetchTotalInspectionDeviceParams) => {
  return GET('/platform/inspectionreport/totalInspectionDevice', params)
}

export type FetchInspectionReportParams = {
  systemProjectId: any
  inspectionDate: string
  inspectionRecordId: number
}

//巡检报告
export const FetchInspectionReport = (params: FetchInspectionReportParams) => {
  return GET('/platform/inspectionreport/queryPlatformInspectionReportList', params)
}
