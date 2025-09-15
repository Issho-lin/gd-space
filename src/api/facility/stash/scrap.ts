import { GET, POST } from '@/utils/request'

export type ReqScrapPages = PageType & {
  creatorName?: string
  submitStartTime?: string
  submitEndTime?: string
  recordStatus?: number
}

export type ResScrapPages = {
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
  materialTotal: number
  remark: string
  contactInformation: string
  approver: number
  approverName: string
  approverCode: string
  approverEmployeeId: number
  approvalTime: string
  /** 记录状态,记录状态,0-草稿,1-待审核,2-已完成,3-不通过,4-排队中 */
  recordStatus: number
  recordStatusName: string
  submitter: number
  submitTime: string
  submitterName: string
  submitterCode: string
  /** 是否是审批人,0-否,1-是 */
  isApprover: number
  scrapMaterialList: {
    id: number
    materialScrapRecordId: number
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
    scrapQty: number
    availableStock: number
  }[]
}

/** 物品报废列表-分页 */
export const getScrapPagesApi = (params: ReqScrapPages) => {
  return GET<{
    total: number
    data: ResScrapPages[]
  }>('/facility/materialScrapRecord/page', params)
}

export type ReqPostScrap = {
  storehouseId: number
  id: string
  storehouseCode: string
  storehouseName: string
  projectId: number
  projectName: string
  materialTotal: number
  remark: string
  approver: number
  approverName: string
  approverCode: string
  recordStatus: number
  contactInformation: string
  scrapMaterials: {
    materialId: number
    id: number
    materialCode: string
    materialClassification: number
    materialClassificationName: string
    materialName: string
    unitOfMeas: number
    unitOfMeasName: string
    brand: string
    storeLocation: string
    availableStock: number
    scrapQty: number
    materialSpecs: string
  }[]
}
/** 物料报废提交/暂存 */
export const postScrapApi = (params: ReqPostScrap) => {
  return POST('/facility/materialScrapRecord/save', params)
}

export type ReqScrapApproval = {
  id: number
  recordStatus: number
}
/** 报废审核 */
export const postScrapApprovalApi = (params: ReqScrapApproval) => {
  return GET('/facility/materialScrapRecord/approve', params)
}

/** 报废删除 */
export const deleteScrapApi = (params: { id: number }) => {
  return GET('/facility/materialScrapRecord/delete', params)
}

export type ReqIsInventory = {
  storehouseId: number
  materialIds: number[]
}
/** 判断仓库物料是否在盘点中 */
export const getIsInventoryApi = (params: ReqIsInventory) => {
  return POST('/facility/inventoryPlan/isInventoring', params, 'json', { __NO_SURVEY__: true })
}
