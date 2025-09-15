import { GET, POST, POSTFORM } from '@/utils/request'

export type ResSupplier = {
  supplierName: string
  supplierCode: string
  id: number
}
/** 查询所有供应商的信息 */
export const getSupplierListApi = () => {
  return GET<ResSupplier[]>('/facility/supplier/findAll')
}

export type ReqSupplierPage = PageType & {
  searchKey?: string
}

export type ResSupplierPage = {
  id: number
  supplierType: number
  typeName: string
  supplierName: string
  supplierShortName: string
  contactsName: string
  contactsMobile: string
  contractNumber: string
  /** 供应商状态,供应商状态,1-启用，0 禁用 */
  supplierStatus: number
}
/** 分页查询供应商 */
export const getSupplierPageApi = (params: ReqSupplierPage) => {
  return GET<{
    total: number
    data: ResSupplierPage[]
  }>('/facility/supplier/page', params)
}

export type ReqEnableSupplier = {
  id: number
  supplierStatus: number
}
/** 停用/启用供应商 */
export const enableSupplierApi = (params: ReqEnableSupplier) => {
  return GET('/facility/supplier/enable', params)
}

export type ReqSaveSupplier = {
  id?: number
  supplierType: number
  supplierName: string
  supplierShortName?: string
  creditCode: string
  address: string
  website?: string
  profile?: string
  filePath?: string
  contactss?: {
    id?: number
    contactsMobile: string
    contactsName: string
    contactsPosition: string
  }[]
  contracts: {
    id?: number
    contractNumber: string
    contractStartDate: string
    contractEndDate: string
    // contractFiles: string
    filePath: string
    fileName: string
  }[]
}
/** 新增/编辑供应商 */
export const saveSupplierApi = (params: ReqSaveSupplier) => {
  return POST('/facility/supplier/saveSupplier', params)
}

/** 导出供应商 */
export const exportSupplierApi = (params: ReqSupplierPage) => {
  return GET('/facility/supplier/exportSuppier', params, 'blob')
}

/** 下载导入模板 */
export const downloadTemplateApi = () => {
  return GET('/facility/supplier/exportTemplate', {}, 'blob')
}

/** 导入供应商 */
export const importSupplierApi = (params: { file: File }) => {
  return POSTFORM('/facility/supplier/importSupplier', params, 'blob')
}

export type ResSupplierDetail = {
  id: number
  supplierType: number
  supplierTypeName: string
  supplierName: string
  supplierShortName: string
  creditCode: string
  address: string
  website: string
  profile: string
  imagePath: string
  filePath: string
  fileName: string
  creator: number
  creatorName: string
  createTime: string
  modifierName: string
  modifier: number
  updateTime: string
  supplierStatus: number
  supplierContactsList: {
    id: number
    supplierId: number
    contactsMobile: string
    contactsName: string
    contactsPosition: string
    /** 是否是主要联系人,0-否,1-是 */
    primaryContactFlag: number
  }[]
  supplierContractLit: {
    id: number
    supplierId: number
    contractNumber: string
    contractStartDate: string
    contractEndDate: string
    filePath: string
    fileName: string
    // contractFiles: string
  }[]
}
/** 供应商详情 */
export const getSupplierDetailApi = (params: { id: number }) => {
  return GET<ResSupplierDetail>('/facility/supplier/detail', params)
}

/** 删除供应商 */
export const deleteSupplierApi = (params: { id: number }) => {
  return GET('/facility/supplier/delete', params)
}

/****************************************************供应商类型****************************************************************** */
export type ResSupplierTypePage = {
  id: number
  typeName: string
  creator: number
  creatorName: string
  createTime: string
  modifierName: string
  modifier: number
  updateTime: string
  grade: number
}
/** 分页查询供应商类型 */
export const getSupplierTypePageApi = (params: PageType) => {
  return GET<{
    total: number
    data: ResSupplierTypePage[]
  }>('/facility/supplierType/page', params)
}

export type ReqAddSupplierType = {
  typeName: string
  id?: number
}
/** 新增/编辑供应商类型 */
export const saveSupplierTypeApi = (params: ReqAddSupplierType) => {
  return POST('/facility/supplierType/save', params)
}

/** 删除供应商类型 */
export const deleteSupplierTypeApi = (params: { id: number }) => {
  return GET('/facility/supplierType/delete', params)
}

export type ResSupplierType = {
  id: number
  typeName: string
}
/** 获取供应商类型列表 */
export const getSupplierTypeListApi = () => {
  return GET<ResSupplierType[]>('/facility/supplierType/list')
}
