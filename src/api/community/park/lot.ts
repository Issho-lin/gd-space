/*
 * @Author: linqibin
 * @Date: 2022-02-15 12:21:20
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:41:08
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST, DELETE, PUT } from '@/utils/request'

export type FetchParkListParams = {
  pageNum?: number
  pageSize?: number
  searchKey?: string
  projectId?: number
}

export type ListType = {
  parkCode: number
  projectName: string
  parkName: string
  district: string
  province: string
  city: string
  parkAddress: string
  lotCount: number
  updateTime: number
}

export const fetchParkListApi = (params: FetchParkListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/platform/parkingInfo/page', params)
}

export type AddParkParams = {
  //parkCode: number
  parkName: string
  projectId: number
  projectName: string
  projectArea?: string
  //province: string
  //provinceCode: number
  //city: string
  //cityCode: number
  //district: string
  //districtCode: number
  //parkAddress: string
  supplierId: number
  parkingLotId: number
  parkingProjectId?: number
  parkingLotUrl?: string
  appKey?: string
  appSecret?: string
}

export const dispatchAddParkApi = (params: AddParkParams) => {
  return POST('/platform/parkingInfo/save', params)
}

export const deleteParkApi = (params: { id: number }) => {
  return DELETE(`/platform/parkingInfo/del/${params}`)
}

export const modifyParkApi = (params: AddParkParams) => {
  return PUT('/platform/parkingInfo/modify', params)
}

export type FetchParkRecordParams = {
  pageNum?: number
  pageSize?: number
  searchKey?: string
  inBeginTime?: string
  inEndTime?: string
  outBeginTime?: string
  outEndTime?: string
  projectId?: number
}

export const fetchParkRecordApi = (params: FetchParkRecordParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/platform/parkingRecord/inAndOutPage', params)
}

export type FetchExportRecordParams = {
  searchKey?: string
  inBeginTime?: string
  inEndTime?: string
  outBeginTime?: string
  outEndTime?: string
  projectId?: number
}

export const fetchExportParkRecordApi = (params: FetchExportRecordParams) => {
  return GET('/platform/parkingRecord/exportInAndOut', params, 'blob')
}

export const fetchErrorRecordApi = (params: FetchParkRecordParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/platform/parkingRecord/errorInAndOutPage', params)
}

export const fetchExportErrorRecordApi = (params: FetchExportRecordParams) => {
  return GET('/platform/parkingRecord/exportErrorInAndOut', params, 'blob')
}

export type FetchErrorOpenParams = {
  pageNum?: number
  pageSize?: number
  searchKey?: string
  beginTime?: string
  endTime?: string
  projectId?: number
  errorType?: number
}

export type FetchExportErrorOpenParams = {
  searchKey?: string
  beginTime?: string
  endTime?: string
  projectId?: number
}

export const fetchErrorOpenRecordApi = (params: FetchErrorOpenParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/platform/parkingRecord/errorOpenPage', params)
}

export const fetchExportErrorOpenRecordApi = (params: FetchExportErrorOpenParams) => {
  return GET('/platform/parkingRecord/exportErrorOpen', params, 'blob')
}

export type PayListType = {
  totalAmount: number
  totalVehicles: number
}

export type FetchPayListParams = {
  pageNum?: number
  pageSize?: number
  searchKey?: string
  time?: string
  type?: number
  projectId?: number
  parkId?: number
}

export const fetchPayListRecordApi = (params: FetchPayListParams) => {
  return GET<{
    total: number
    data: PayListType[]
  }>('/platform/parkingTemporaryCharge/page', params)
}

export type FetchEquipmentdParkDetailParams = {
  pageNum?: number
  pageSize?: number
  searchKey?: string
  projectId?: number
}

export type FetchParkDetailParams = {
  pageNum?: number
  pageSize?: number
  searchKey?: string
  parkId?: number
}

export const fetchEquipmentdListRecordApi = (params: FetchEquipmentdParkDetailParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/platform/parkingDevice/page', params)
}

export const fetchInAndOutRecordApi = (params: FetchParkDetailParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/platform/parkingDevice/laneDataPage', params)
}

export const fetchParkingSpaceRecordApi = (params: FetchParkDetailParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/platform/parkingDevice/lotDataPage', params)
}

export type FetchTempChargeParams = {
  projectId?: number
  plate?: string
}

export const fetchTempChargeApi = (params: FetchTempChargeParams) => {
  return GET('/platform/parkingTemporaryCharge/tempCharge', params)
}

export type TempChargeSaveParams = {
  plate: string
  parkingLotId: string
  parkName: string
  cashAmount: string
  tranAmount: string
  deductedAmount: string
  inLaneId: string
  inLaneName: string
  inTime: string
  inPicture: string
  inPicture2: string
  payType: number
}

export const dispatchTempChargeSaveApi = (params: TempChargeSaveParams) => {
  return POST('/platform/parkingTemporaryCharge/save', params)
}

export type FetchTempChargeStatisticsParams = {
  time?: string
  type?: string
}

export const fetchTempChargeStatisticsApi = (params: FetchTempChargeStatisticsParams) => {
  return GET('/platform/parkingTemporaryCharge/statistics', params)
}

// 同步进出场记录
export type SyncParkRecordParams = {
  projectId: number
  startTime: string
  endTime: string
}
export const syncParkRecordApi = (params: SyncParkRecordParams) => {
  return POST('/platform/parkingRecord/dataSync', params)
}

export type LotPicType = {
  inPicture: string
  inPicture2: string
  outPicture: string
  outPicture2: string
}
// 图片转base64
export const lotPicToBase64Api = (params: LotPicType) => {
  return POST<LotPicType>('/platform/parkingRecord/showImage', params)
}
