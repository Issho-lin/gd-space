import { GET, POST } from '@/utils/request'
export type ReqCheckTaskPages = PageType & {
  checkObjectId?: number // 核查对象id,即项目id
  checkObjectIds?: number[] // 核查对象ids,即项目ids
  checkProfessionCategoryId?: number //专业类别id
  checkRange: 1 | 2 //计划核查范围,1-总部,2-项目
  endTime?: string //结束时间
  id?: number //任务id
  order?: boolean //当前分页查询排序字段
  sort?: boolean //当前分页查询排序规则
  startTime?: string //开始时间
  taskStatus?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 //任务状态,0-未开始,1-待办,2-整改中,3-完成待审核,4-延期待审核,5-关闭待审核,6-已关闭,7-已完成
  tenantId?: number //租户id
}
export type checkTaskTrajectoryList = {
  checkTaskId: number
  checkTaskStatus: number
  checkUserName: string
  closeDesc: string

  closeReason: 0 | 1
  completeDesc: string
  deductPointsScore: number
  followUp: number
  followUpName: string
  id: number
  isRectifyProcess: 0 | 1
  isRepairWorkOrder: 0 | 1
  operator: number
  operatorName: string
  operatorRecord: string
  operatorTime: string
  questionCategoryId: number
  rectifyDelayDate: string
  rectifyDelayReason: string
  rectifyEndDate: string
  rectifyInfo: string
  remark: string
  repairWorkOrderId: number
  reviewedByName: string
  rewardBy: number
  rewardByName: string
  rewardScore: number
  taskTrajectoryName: string
  uploadPath: string
  typeCode: string
  workCode: string
}
export type ResCheckTaskItem = {
  auditPermission: boolean
  checkMethod: string
  checkObjectId: number
  checkRange: number
  checkObjectName: string
  checkPlanId: number
  checkProfessionCategoryId: number
  checkProfessionCategoryName: string
  checkTargetId: number
  checkUserName: string
  closeUserName: string
  closedPermission: boolean
  delayPermission: boolean
  handlePermission: boolean
  id: number
  planName: string
  qualifiedUserName: string
  rectificationEndTime: string
  rectificationFollowUp: number
  rectificationFollowUpName: string
  targetImg: string
  targetName: string
  targetRequire: string
  targetScore: number
  taskCode: string
  taskEndDate: string
  taskStartDate: string
  taskStartEndDate: string
  taskStatus: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7
  checkTaskTrajectoryList: checkTaskTrajectoryList[]
}
/** 分页   */
export const getCheckTaskPagesApi = (params: ReqCheckTaskPages) => {
  return GET<{ total: number; data: ResCheckTaskItem[] }>('/facility/check/checkTask/page', params)
}
export type ReqCheckTaskExport = {
  checkObjectId?: number
  checkProfessionCategoryId?: number
  checkRange: 1 | 2
  endTime?: string
  startTime?: string
  taskStatus?: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7
  searchKey?: string
}
/** 查询   */
export const queryCheckTaskInfoApi = (params: { id: number }) => {
  return GET<ResCheckTaskItem>('/facility/check/checkTask/queryById', params)
}
/** 导出   */
export const exportCheckTaskApi = (params: ReqCheckTaskExport) => {
  return GET('/facility/check/checkTask/exportExcel', params, 'blob')
}
export type repairOrder = {
  addressDetail: string
  content: string
  orderSource: number
  projectId: number
  projectName: string
  repairArea: string
  repairTypeId: number
  repairTypeName: string
  workLevel: number
}
export type ReqHandleCheckTask = {
  checkTaskId: number
  checkTaskStatus: 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7
  closeDesc: string
  closeReason: 0 | 1
  completeDesc: string
  deductPointsScore: number
  followUp: number
  followUpName: string
  isRectifyProcess: 0 | 1
  isRepairWorkOrder: 0 | 1
  operator: number
  operatorName: string
  operatorRecord: string
  uploadPath: string
  taskTrajectoryName: string
  rewardScore: number
  rewardByName: string
  rewardBy: number
  reviewedByName: string
  repairWorkOrderId: number
  repairOrder: repairOrder
  remark: string
  rectifyInfo: string
  rectifyEndDate: string
  rectifyDelayReason: string
  rectifyDelayDate: string
  questionCategoryId: number
  operatorTime: string
}
/** 处理   */
export const handleCheckTaskApi = (params: ReqHandleCheckTask) => {
  return POST('/facility/check/checkTask/dealCheckTask', params)
}
/** 图片上传   */
export const CheckTaskUploadUrl = '/facility/asset/assetDeviceLedger/upload'
/** 批处理   */
export const batchCheckTaskApi = (params: ReqHandleCheckTask[]) => {
  return POST('/facility/check/checkTask/batchDealCheckTask', params)
}
