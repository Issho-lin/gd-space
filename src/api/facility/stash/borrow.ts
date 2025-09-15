import { GET, POST } from '@/utils/request'

export type ReqMaterialBorrowRecordPages = {
  applyerName?: string
  submitStartTime?: string
  submitEndTime?: string
  /** 记录状态,1-待审核,2-已完成,3-不通过,4-排队中,5-已取消 */
  recordStatus?: number
  /** 借用类型,1-物品借用,2-借用归还 */
  borrowType?: number
}

export type ResMaterialBorrowRecordPages = {
  id: number
  storehouseId: number
  storehouseCode: string
  storehouseName: string
  projectId: number
  projectName: string
  creator: number
  creatorName: string
  creatorCode: string
  createTime: string
  modifier: number
  modifierName: string
  modifierCode: string
  updateTime: string
  materialTotal: number
  remark: string
  contactInformation: string
  approver: number
  approverName: string
  approverCode: string
  approvalTime: string
  applyer: number
  applyerName: string
  applyerCode: string
  applyTime: string
  /** 记录状态,1-待审核,2-已完成,3-不通过,4-排队中,5-已取消 */
  recordStatus: number
  recordStatusName: string
  /** 是否是审批人,0-否,1-是 */
  isApprover: number
  /** 借用类型,1-物品借用,2-借用归还 */
  borrowType: number
  borrowTypeName: string
  borrowMaterialList: {
    id: number
    materialBorrowRecordId: number
    materialId: number
    materialCode: string
    materialClassification: number
    materialClassificationName: string
    materialName: string
    materialSpecs: string
    unitOfMeas: number
    unitOfMeasName: string
    brand: string
    storeLocation: string
    stockQty: number
    applyQty: number
  }[]
}

/** 分页查询物料借用记录 */
export const getMaterialBorrowRecordPagesApi = (params: ReqMaterialBorrowRecordPages) => {
  return GET<{
    total: number
    data: ResMaterialBorrowRecordPages[]
  }>('/facility/materialBorrowRecord/page', params)
}

export type ReqSaveMaterialBorrowRecord = {
  materialTotal: number
  id: number
  applyerName: string
  projectId: number
  contactInformation: string
  storehouseId: number
  storehouseCode: string
  storehouseName: string
  /** 记录状态,1-待审核,2-已完成,3-不通过,4-排队中,5-已取消 */
  recordStatus: number
  projectName: string
  applyerCode: string
  applyer: number
  remark: string
  expectedReturnDate: string
  borrowMaterials: {
    id: number
    materialBorrowRecordId: number
    materialId: number
    materialCode: string
    materialClassification: number
    materialClassificationName: string
    materialName: string
    materialSpecs: string
    unitOfMeas: number
    unitOfMeasName: string
    brand: string
    storeLocation: string
    stockQty: number
    applyQty: number
  }[]
}
/** 保存物料借用记录 */
export const saveMaterialBorrowRecordApi = (params: ReqSaveMaterialBorrowRecord) => {
  return POST('/facility/materialBorrowRecord/save', params)
}

export type ReqApproveMaterialBorrowRecord = {
  id: number
  /** 记录状态,1-待审核,2-已完成,3-不通过,4-排队中,5-已取消 */
  recordStatus: number
  /** 借用类型,1-物品借用,2-借用归还 */
  borrowType: number
}

/** 审批物料借用记录 */
export const approveMaterialBorrowRecordApi = (params: ReqApproveMaterialBorrowRecord) => {
  return GET('/facility/materialBorrowRecord/approve', params)
}

export type ReqMaterialStockList = {
  projectId?: number
  searchValue?: string
  storehouseId?: number
  classificationId?: number
}

export type ResMaterialStockList = {
  brand: string
  classificationId: number
  classificationName: string
  createBy: string
  createByName: string
  createTime: string
  id: number
  isConsumables: number
  lockQty: number
  lowerThresholdLimit: number
  materialClassificationName: string
  materialCode: string
  materialId: number
  materialName: string
  materialSpecs: string
  projectId: number
  projectName: string
  recentlyExpired: string
  salesUnitPrice: number
  stockAmount: number
  stockQty: number
  stockUnitPrice: number
  storeLocation: string
  storehouseId: number
  storehouseName: string
  unitOfMeas: number
  updateBy: string
  updateByName: string
  updateTime: string
  upperThresholdLimit: number
  applyQty: number
}

/** 分页查询可用物料库存信息 */
export const getMaterialStockListApi = (params: ReqMaterialStockList & PageType) => {
  return GET<{
    total: number
    data: ResMaterialStockList[]
  }>('/facility/storehouse/storehouseStockInfo/stockInfoVoFilterExpByPage', params)
}
