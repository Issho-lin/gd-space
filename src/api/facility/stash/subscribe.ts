import { GET, POST } from '@/utils/request'

export type ReqStashSubscribePages = PageType & {
  searchValue?: string
  startDate?: string
  endDate?: string
  /** 状态（0-待审核，1-通过，2-不通过。3-已取消） */
  status?: number
}

export type ResStashSubscribePages = {
  applicant: string
  applicantCode: string
  applicantName: string
  applicantPhone: string
  bugTotal: number
  buyDesc: string
  createBy: string
  createByName: string
  createTime: string
  id: number
  isAuditor: boolean
  materialList: {
    applyQty: number
    arrivalTime: string
    /** 审核状态（0-未审核，1-审核通过，2-审核不通过） */
    auditStatus: number
    brand: string
    createBy: string
    createByName: string
    createTime: string
    id: number
    /** 是否已补料（0-未补料，1-已补料） */
    isMaterialAlready: number
    /** 是否通知申请人（0-通知，1-不通知） */
    isNotifyApplicant: number
    materialClassification: string
    materialCode: string
    materialId: number
    materialName: string
    materialSpecs: string
    price: number
    remarks: string
    storehouseId: number
    subscriptionId: number
    tenantId: number
    type: number
    unitOfMeas: string
    updateBy: string
    updateByName: string
    updateTime: string
  }[]
  projectId: number
  projectName: string
  /** 状态（0-待审核，1-通过，2-不通过。3-已取消） */
  status: number
  statusName: string
  tenantId: number
  totalPrice: number
  type: number
  typeName: string
  updateBy: string
  updateByName: string
  updateTime: string
}
/** 分页查询申购记录表 */
export const getStashSubscribePagesApi = (params: ReqStashSubscribePages) => {
  return GET<{
    total: number
    data: ResStashSubscribePages[]
  }>('/facility/storehouse/storehouseSubscriptionRecord/page', params)
}

export type ReqStashSubscribe = {
  applicant: string
  applicantCode: string
  applicantName: string
  applicantPhone: string
  bugTotal: number
  buyDesc: string
  materialList: {
    applyQty: number
    brand: string
    materialClassification: number
    materialCode: string
    materialId: number
    materialName: string
    materialSpecs: string
    price: number
    remarks: string
    type: number
    unitOfMeas: string
  }[]
  projectId: number
  projectName: string
  totalPrice: number
  /** 申购类型（1-应急维修，2-计划采购，3-常用备库） */
  type: number
}
/** 新增申购记录表 */
export const postStashSubscribeApi = (params: ReqStashSubscribe) => {
  return POST('/facility/storehouse/storehouseSubscriptionRecord/save', params)
}

export type ReqStashSubscribeAudit = {
  id: number
  status: number
}
/** 申购记录审核 */
export const postStashSubscribeAuditApi = (params: ReqStashSubscribeAudit) => {
  return GET('/facility/storehouse/storehouseSubscriptionRecord/operateProcess', params)
}

/** 根据id查询申购记录 */
export const getStashSubscribeByIdApi = (id: number) => {
  return GET<ResStashSubscribePages>(`/facility/storehouse/storehouseSubscriptionRecord/${id}`)
}
