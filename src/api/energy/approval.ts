import { GET, POST } from '@/utils/request'

export type ReqApprovalPages = {
  planName?: string
  projectId: number
  queryType: number
}

export type ResApprovalPages = {
  approvalId: number
  approvalNumber: string
  /** 审批状态:0处理中，1审批通过、2审批驳回 */
  approvalStatus: number
  /** 审批类型:新增、编辑、删除 */
  approvalType: string
  initiationTime: string
  initiator: number
  initiatorName: string
  planEndDate: string
  planName: string
  planStartDate: string
  quotaPlanId: number
  approvalSpendTime: string
  rejectRemark: string
  isRevoke: number
  handlingMethod: number
  isApproved: boolean
}

export const getApprovalPagesApi = (params: ReqApprovalPages) => {
  return GET<{
    total: number
    data: ResApprovalPages[]
  }>('/platform/energy/approval/page', params)
}

export type ResApprovalInfo = {
  actualEnergy: number
  /** 审批状态(0-待审批、1-审核通过、2-驳回、3-——) */
  approveStatus: number
  isRevoke: number
  consumeRatio: string
  createTime: string
  differEnergy: number
  energyModelId: number
  energyModelSubItemId: number
  energyModelSubItemName: string
  energyQuotaCalendarList: {
    dateType: number
    oldDateType: number
    isModifiedEnergy: number
    modifiedEnergy: number
    quotaCalendarId: number
    quotaDate: string
    quotaEnergy: number
    quotaPlanId: number
  }[]
  maxDeviationRange: number
  minDeviationRange: number
  normalRangeEnd: number
  normalRangeStart: number
  oldSplitType: number
  oldTotalEnergy: number
  planEndDate: string
  planName: string
  planStartDate: string
  planStatus: number
  projectId: number
  projectName: string
  quotaPlanId: number
  seriousDeviationMaxRange: string
  seriousDeviationMinRange: string
  splitType: number
  tenantId: number
  totalEnergy: number
  typeConfigId: number
  typeName: string
  unit: string
  weightFactorHoliday: number
  weightFactorWeekday: number
  weightFactorWeekend: number
  createName: string
  updateName: string
  updateTime: string
  oldPlanName: string
  oldPlanDate: string
  oldDeviationRange: string
}

export type ReqApprovalInfo = {
  quotaPlanId: number
  approvalId: number
}
export const getApprovalInfoApi = (params: ReqApprovalInfo) => {
  return GET<ResApprovalInfo>('/platform/energy/approval/queryApproveByPlanId', params)
}

export type ResApprovalLog = {
  approvalId: number
  approvalTime: string
  handlerId: number
  handlerName: string
  id: number
  /** 操作记录:发起、处理中、通过、驳回、撤销 */
  operateLog: string
}
export const getApprovalLogApi = (params: { approvalId: number }) => {
  return GET<ResApprovalLog[]>('/platform/energy/approval/queryLogList', params)
}

export type ReqApprovalOperation = {
  approvalId: number
  /** 审批状态:1审批通过、2审批驳回 */
  approvalStatus: number
  quotaPlanId: number
  rejectRemark?: string
}
export const approveOperationApi = (params: ReqApprovalOperation) => {
  return POST('/platform/energy/approval/approveOperation', params)
}

export const approvalRevokeApi = (params: { approvalId: number }) => {
  return GET('/platform/energy/approval/revokeOperation', params)
}
