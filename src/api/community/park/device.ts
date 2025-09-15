/*
 * @Author: linqibin
 * @Date: 2023-09-15 17:24:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:31:59
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqParkingDevicePages = PageType & {
  searchKey?: string
}
export type ResParkingDevicePages = {
  id: number
  projectId: number
  projectName: string
  productCode: number
  productName: string
  deviceId: string
  deviceName: string
  deviceCode: string
  deviceStatus: number
  deviceStatusDes: string
  runStatus: number
  runStatusDes: string
  categoryId: string
  categoryName: string
  subCategoryId: string
  subCategoryName: string
}

export const getParkingDevicePagesApi = (params: ReqParkingDevicePages) => {
  return GET<{
    total: number
    data: ResParkingDevicePages[]
  }>('/platform/parkingDevice/getDevicePage', params)
}

export type ReqRemoteOpenGate = {
  deviceId: string
  openModel: number
}

export const remoteOpenGateApi = (params: ReqRemoteOpenGate) => {
  return POST('/platform/parkingDevice/remoteOpenGate', params)
}
