/*
 * @Author: linqibin
 * @Date: 2023-02-09 15:01:21
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-07 11:00:06
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, PUT, DELETE } from '@/utils/request'

export interface FetchGatewayListParams extends PageType {
  searchKey?: string
  projectId?: number
}
export type GatewayListType = {
  id: number
  projectId: number
  supplierName: string
  projectName: string
  supplierId: number
  gatewayName: string
  appUrl: string
  appSecret: string
  appKey: string
  remarks: string
  createTime: string
  updateTime: string
}

/** 项目网关配置查询 */
export const fetchGatewayListApi = (params: FetchGatewayListParams) => {
  return GET<{
    total: number
    data: GatewayListType[]
  }>('/platform/ibms/config/page', params)
}

export type AddGatewayParams = {
  projectId: number
  projectName: string
  supplierId: number
  appUrl: string
  appSecret: string
  appKey: string
  remarks: string
  gatewayName: string
}
/** 项目网关配置新增 */
export const addGatewayApi = (params: AddGatewayParams) => {
  return POST('/platform/ibms/config/save', params)
}

export type EditGatewayParams = { id: number } & AddGatewayParams
/** 项目网关配置编辑 */
export const editGatewayApi = (params: AddGatewayParams) => {
  return PUT('/platform/ibms/config/modify', params)
}

/** 项目网关配置删除 */
export const deleteGatwayApi = (params: { id: number }) => {
  return DELETE(`/platform/ibms/config/del/${params.id}`)
}

export type ReqGatewayDevicePage = PageType & {
  projectId?: number
}
export type ResGatewayDevicePage = {
  id: number
  projectId: number
  projectName: string
  supplierId: number
  productId: number
  productName: string
  supplierName: string
  did: string
  deviceName: string
}
/** 网关设备列表 */
export const getGatewayDevicePagesApi = (params: ReqGatewayDevicePage) => {
  return GET<{
    total: number
    data: ResGatewayDevicePage[]
  }>('/platform/gatewayDevice/page', params)
}

export type ReqAddGatewayDevice = {
  projectId: number
  projectName: string
  supplierId: number
  productId: number
  did: string
  deviceName: string
}
export const addGatewayDeviceApi = (params: ReqAddGatewayDevice) => {
  return POST('/platform/gatewayDevice/save', params)
}

export type ReqEditGatewayDevice = ReqAddGatewayDevice & {
  id: number
}
export const editGatewayDeviceApi = (params: ReqEditGatewayDevice) => {
  return POST('/platform/gatewayDevice/modify', params)
}

export const deleteGatwayDeviceApi = (params: { id: number }) => {
  return POST('/platform/gatewayDevice/delete', params)
}

export type ReqGateWayDeviceList = {
  projectCode: string
  productKey: string
}

export type ResGateWayDeviceList = {
  productKey: string
  did: string
  deviceName: string
}
/** 获取Iot网关设备 */
export const getGateWayDeviceListApi = (params: ReqGateWayDeviceList) => {
  return GET<ResGateWayDeviceList[]>('/platform/gatewayDevice/getGateWayDevice', params)
}
