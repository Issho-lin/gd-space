import { GET, POST } from '@/utils/request'

export type ReqDeviceTypePages = PageType & {
  searchKey?: string
  categoryId?: string
  subCategoryId?: string
}

export type ResDeviceTypePages = {
  categoryId: string
  categoryName: string
  subCategoryId: string
  subCategoryName: string
  typeCode: string
  typeName: string
  remarks: string
  typeStatus: number
  createTime: string
  updateTime: string
}
/** 设备分类分页查询 */
export const getDeviceTypePagesApi = (params: ReqDeviceTypePages) => {
  return GET<{
    total: number
    data: ResDeviceTypePages[]
  }>('/platform/deviceType/page', params)
}

export type ReqAddDeviceType = {
  typeCode: string
  categoryId: string
  subCategoryId: string
  typeName: string
  remarks: string
}
/** 设备分类新增 */
export const addDeviceTypeApi = (params: ReqAddDeviceType) => {
  return POST('/platform/deviceType/save', params)
}

export type ReqUpdateDeviceType = {
  typeCode: string
  typeName: string
  remarks: string
}
/** 设备分类编辑 */
export const updateDeviceTypeApi = (params: ReqUpdateDeviceType) => {
  return POST('/platform/deviceType/update', params)
}

export type ReqActivatedDeviceType = {
  typeCode: string
  typeStatus: number
}
/** 设备分类-启用/禁用 */
export const activatedDeviceTypeApi = (params: ReqActivatedDeviceType) => {
  return POST('/platform/deviceType/active', params)
}

export type ReqDeleteDeviceType = {
  typeCode: string
}
/** 设备分类删除 */
export const deleteDeviceTypeApi = (params: ReqDeleteDeviceType) => {
  return POST('/platform/deviceType/delete', params)
}

export type ReqDeviceTypeList = {
  subCategoryId: string
}
export type ResDeviceTypeList = {
  typeCode: string
  categoryId: string
  subCategoryId: string
  typeName: string
  typeImage: string
  typeStatus: number
  remarks: string
  creator: string
  modifier: string
  createTime: number
  updateTime: number
}
/** 获取设备类型列表 */
export const getDeviceTypeListApi = (params: ReqDeviceTypeList) => {
  return GET<ResDeviceTypeList[]>('/platform/deviceType/list', params)
}

export type ResDeviceTypeTree = {
  subCategoryId: string
  subCategoryName: string
  typeCode: string
  typeName: string
  children: ResDeviceTypeTree[]
}
/** 获取设备类型树 */
export const getDeviceTypeTreeApi = (params: ReqDeviceTypeList) => {
  return GET<ResDeviceTypeTree>('/platform/deviceType/tree', params)
}

export type ResDeviceTypeByProduct = {
  id: number
  typeCode: string
  typeName: string
}
/** 根据产品获取设备类型 */
export const getDeviceTypeListByProductApi = (params: { productId: string }) => {
  return GET<ResDeviceTypeByProduct[]>('/platform/deviceType/deviceTypeList', params)
}
