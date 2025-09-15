import { GET, POST } from '@/utils/request'

export type ReqBorrowMaterialPages = {
  materialName?: string
  applyerName?: string
  expectedReturnStartDate?: string
  expectedReturnEndDate?: string
}

export type ResBorrowMaterialPages = {
  id: number
  materialBorrowRecordId: number
  materialId: number
  materialCode: string
  materialClassification: number
  materialClassificationName: string
  materialName: string
  materialSpecs: string
  unitOfMeas: string
  unitOfMeasName: string
  brand: string
  storeLocation: string
  applyQty: string
  isTimeout: number
  expectedReturnDate: string
  applyer: number
  applyerName: string
  applyerCode: string
  createTime: string
  storehouseId: number
  storehouseCode: string
  storehouseName: string
  /** 是否是审核人,0-否，1-是 */
  isApprover: number
}
/** 待还物料分页 */
export const getBorrowMaterialPagesApi = (params: ReqBorrowMaterialPages & PageType) => {
  return GET<{
    total: number
    data: ResBorrowMaterialPages[]
  }>('/facility/borrowMaterial/page', params)
}

/** 导出待还物料 */
export const exportBorrowMaterialApi = (params: ReqBorrowMaterialPages) => {
  return GET('/facility/borrowMaterial/exportBorrowMaterial', params, 'blob')
}

/** 物料借用归还确认 */
export const confirmBorrowMaterialApi = (params: { id: number }) => {
  return GET('/facility/borrowMaterial/returnMaterial', params)
}

/** 待还物料催还/批量催还 */
export const remindBorrowMaterialApi = (params: { ids: number[] }) => {
  return POST('/facility/borrowMaterial/urgeMaterial', params)
}
