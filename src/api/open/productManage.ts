/*
 * @Author: linqibin
 * @Date: 2022-01-06 17:35:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 15:37:42
 * @Description: 开放平台产品管理接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST, PUT, DELETE } from '@/utils/request'

export type FetchListParams = {
  pageNum?: number
  pageSize?: number
  productName?: string
  categoryId?: string
  subCategoryId?: string
  pushStatus?: number
}

export type ListType = {
  productId: number
  productCode: string
  productName: string
  productKey: string
  productImage: string
  supplierId: number
  supplierName: string
  categoryId: number
  categoryName: string
  subCategoryId: number
  subCategoryName: string
  nodeType: number
  mainAccount: string
  pushTime: string
  pushStatus: number
  networkMode: number
  networkModeName: string
  networkModeImagePath: string
  productSystem: string
  productProtocol: string
  productProtocolName: string
  productProtocolImagePath: string
  createTime: string
  showProductImage: string
  categoryAndSubCategory: string
  remark: string
}

export const fetchProductListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/platform/info/page', params)
}

export type CardType = {
  subCategoryName: string
  productInfoList: ListType[]
}

export const fetchProductCardsApi = (params: FetchListParams) => {
  return GET<CardType[]>('/platform/info/card', params)
}

export type FunctionVoType = {
  id: number
  productId: number
  productName: string
  funcName: string
  funcType: number
  funcSsid: string
  dataType: number
  dataDef: string
  dataTransType: number
  funcCategory: number
}

export type DetailType = {
  productId: number
  productCode: string
  productName: string
  productKey: string
  productImage: string
  supplierId: number
  supplierName: string
  categoryId: string
  categoryName: string
  subCategoryId: string
  subCategoryName: string
  nodeType: number
  mainAccount: string
  pushTime: string
  pushStatus: number
  networkMode: number
  networkModeName: string
  networkModeImagePath: string
  moduleBrand: number
  moduleProtocol: number
  productSystem: string
  productProtocol: string
  createTime: string
  showProductImage: string
  functionVOList: FunctionVoType[]
  standardFunctionVOList: FunctionVoType[]
  categoryAndSubCategory: string
}

export const fetchProductDetailApi = (params: { productId: number }) => {
  return GET<DetailType>('/platform/info/one', params)
}

export type AddOrUpdateProductParams = {
  productId?: number
  productName: string
  productCode: string
  productKey: string
  productImage: string
  supplierId: number
  categoryId: string
  subCategoryId: string
  nodeType: number
  mainAccount: string
  networkMode: number
  productSystem: string
  productProtocol: string
  protocolType?: string
  moduleBrand?: number
  moduleProtocol?: number
}

export const addProductApi = (params: AddOrUpdateProductParams) => {
  return POST('/platform/info/add', params)
}

export const updateProductApi = (params: AddOrUpdateProductParams) => {
  return PUT('/platform/info/modify', params)
}

export const deleteProductApi = (params: { productId: number }) => {
  return DELETE(`/platform/info/del/${params.productId}`)
}

export type AddStandardFuncParams = {
  productId: number
  list: string[]
}
export const addStandardFuncApi = (params: AddStandardFuncParams) => {
  return POST('/platform/function/add/standard/function', params)
}

export type AddDefineFuncParams = {
  productId: number
  functionList: any[]
}

export const addDefineFuncApi = (params: AddDefineFuncParams) => {
  return POST('/platform/function/add/define/function', params)
}

export type UpdateFuncParams = {
  id: number
  funcName: string
  funcType: number
  funcSsid: string
  dataType: number
  dataDef: string
  dataTransType: number
}

export const updateFuncApi = (params: UpdateFuncParams) => {
  return PUT('/platform/function/modify', params)
}

export const deleteFuncApi = (params: { id: number }) => {
  return DELETE(`/platform/function/del/${params.id}`)
}

export const fetchFunctionByProductIdApi = (params: { productId: number }) => {
  return GET<FunctionVoType[]>(`/platform/function/byProductId/${params.productId}`)
}

export type StandardListType = {
  funcId: string
  funcName: string
  funcType: number
  funcSsid: string
  dataType: number
  dataDef: string
  dataTransType: number
}

export const fetchStandardFuncListApi = (params: { productId: number }) => {
  return GET<StandardListType[]>('/platform/standardFunction/list', params)
}

export const releaseProductApi = (params: { productId: number }) => {
  return GET('/platform/info/release', params)
}

export type RegisterDeviceType = {
  id: number
  productId: number
  productName: string
  deviceId: string
  deviceName: string
  deviceStatus: number
  lastOnlineTime: string
  createTime: string
  updateTime: string
  projectId: number
  projectName: string
  categoryId: string
  categoryName: string
  subCategoryId: string
  subCategoryName: string
  deviceMac: string
  deviceIp: string
  deviceSn: string
  subnetMask: string
  dnsServer: string
}

export type FetchRegisterDeviceParams = {
  productId: number
  pageNum: number
  pageSize: number
}

export const fetchRegisterDeviceListApi = (params: FetchRegisterDeviceParams) => {
  return GET<{
    total: number
    data: RegisterDeviceType[]
  }>('/platform/device/register/page', params)
}
