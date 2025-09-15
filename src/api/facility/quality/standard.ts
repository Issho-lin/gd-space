import { GET, POST, POSTFORM } from '@/utils/request'
/**
 * 设备设施运维管理-品质核查-品质标准-计划管理
 */
export type ReqStandardPlanList = PageType & {
  searchKey?: string
  projectId?: number
  checkRange?: 1 | 2
}
export type ResStandardPlanItem = {
  id: number
  planName: string
  checkObjectsId: string
  checkObjectsName: string
  checkRange: 1 | 2 //计划核查范围,1-总部,2-项目
  checkRangeName: string
  checkTargetCount: number //关联指标数
  periodDate: string
  checkedByEmployees: string
  checkedByEmployeesName: string
  checkedByPostsId: string
  checkedByPostsName: string
  qualifiedReviewers: string
  qualifiedReviewersName: string
  qualifiedReviewPosts: string
  qualifiedReviewPostsName: string
  closeReviewers: string
  closeReviewersName: string
  closeReviewPosts: string
  closeReviewPostsName: string
  updateTime: string
  startDate: string
  endDate: null
  planStatus: 0 | 1 //计划状态,0-禁用,1-启用
  planStatusName: string
  isScoring: 0 | 1 //是否计分,0-否,1-是
  remark: string
}
// 标准计划 分页
export const getStandardPlanApi = (params: ReqStandardPlanList) => {
  return GET<{ total: number; data: ResStandardPlanItem[] }>('/facility/checkPlan/page', params)
}
export type checkObjectsPlan = { projectId: number; projectName: string }
export type checkedByEmployees = { employeeId: number; employeeName: string }
export type checkedByrole = { roleId: number; roleName: string }
export type ReqAddStandardPlan = {
  id?: number // 编辑 计划ID
  planName: string // 计划名称
  remark: string // 描述
  checkRange: 1 | 2 // 计划核查范围 1-总部 2-项目
  isScoring: 0 | 1 // 是否计分 0-否 1-是
  startDate: string
  endDate: string
  isAlways: 0 | 1 //是否永不过期,0-否,1-是
  checkObjects: checkObjectsPlan[] // 核查项目
  checkedByEmployees: checkedByEmployees[] // 核查员工
  checkedByPosts: checkedByrole[] // 核查岗位
  qualifiedReviewers: checkedByEmployees[] // 合格审阅员
  qualifiedReviewPosts: checkedByrole[] // 合格审阅岗位
  closeReviewers: checkedByEmployees[] // 关闭审阅员
  closeReviewPosts: checkedByrole[] // 关闭审阅岗位
}
// 标准计划 新增 Or 编辑
export const addOrUpdateStandardPlanApi = (params: ReqAddStandardPlan) => {
  return POST('/facility/checkPlan/save', params)
}
export type ResStandardPlanInfo = {
  id: number
  planName: string
  startDate: string
  endDate: string
  isAlways: 0 | 1 // 是否永不过期,0-否,1-是
  remark: string
  planStatus: 0 | 1 // 计划状态,0-禁用,1-启用
  checkRange: 1 | 2 // 计划核查范围,1-总部,2-项目
  isScoring: 0 | 1 // 是否计分,0-否,1-是
  value?: number
  label?: string
}
// 标准计划 信息查询
export const queryStandardPlanInfoApi = (params?: { id: number }) => {
  return GET<ResStandardPlanInfo[]>('/facility/checkPlan/queryByProjects', params)
}
// 查询所有 标准计划  用于 考核指标 所属计划下拉
export const queryAllPlanInfoApi = () => {
  return GET<ResStandardPlanInfo[]>('/facility/checkPlan/queryAllByProjects')
}
// 标准计划 调整记录
export type updateContent = { fieldName: string; beforeValue: string; afterValue: string }
export type ResDetailRecordStandardPlan = {
  id: number
  updateDataTypeName: string
  updateDataTypeCode: string
  creator: number
  createTime: string
  creatorName: string
  tenantId: number
  updateContent: updateContent[]
}
export const detailRecordStandardPlanApi = (params: { id: number }) => {
  return GET<ResDetailRecordStandardPlan[]>(
    '/facility/checkPlan/queryFieldModifyRecordList',
    params,
  )
}
export type ReqRelationalStandardPlan = {
  id: number // id
  generationMethod?: 1 | 2 // 生成方式,1-按频次生成,2-手动生成
}
export type checkTargetList = {
  id: number
  checkProfessionCategoryId: number
  checkProfessionClassificationName: string
  targetName: string
  targetScore: string
  generationMethod: 1 | 2 //生成方式,1-按频次生成,2-手动生成
  generationMethodName: string
}
export type ResRelationalStandardPlan = {
  id: number
  checkPlanName: string
  targetTotal: number
  targetScore: number
  checkTargetList: checkTargetList[]
}
// 标准计划 关联指标
export const getRelationalStandardPlanApi = (params: ReqRelationalStandardPlan) => {
  return GET<ResRelationalStandardPlan>('/facility/checkPlan/queryCheckRelTarget', params)
}
export type ReqDeleteStandardPlan = { id: number }
// 标准计划 删除计划
export const deleteStandardPlanApi = (params: ReqDeleteStandardPlan) => {
  return GET('/facility/checkPlan/delete', params)
}
export type ReqStandardPlanStatus = { id: number; planStatus: number }
// 标准计划 启用禁用核查计划
export const setStandardPlanStatus = (params: ReqStandardPlanStatus) => {
  return GET('/facility/checkPlan/enableOrDisable', params)
}
/**
 * 设备设施运维管理-品质核查-品质标准-考核指标
 */
export type ReqStandardMetricsList = PageType & {
  checkPlanId?: number // 核查计划id
  checkProfessionCategoryId?: number // 专业类别id
  checkRange?: 1 | 2 //核查范围,1-总部,2-项目
  enableStatus?: 0 | 1 //启用状态,0-禁用,1-启用
  generationMethod?: 1 | 2 //生成方式,1-按频次生成,2-手动生
  targetName?: string //指标名称
}
export type ResStandardMetricsItem = {
  id: number
  checkFrequency: number //检查频次
  checkMethod: string //检查方法
  checkPlanId: number //核查计划id
  checkProfessionCategoryId: number //专业类别
  checkProfessionCategoryName: string //分类名称
  checkRange: 1 | 2 // 核查范围,1-总部,2-项目
  checkRangeName: string //核查范围名称
  frequencyUnit: 1 | 2 | 3 | 4 | 5 | 6 //频次单位,1-天,2-周,3-月,4-季度,5-半年,6-年
  generationMethod: 1 | 2 //生成方式,1-按频次生成,2-手动生成
  generationMethodName: string
  targetName: string
  enableStatus: 0 | 1 //启用状态,0-禁用,1-启用
  expireFlag: number // 过期
}
// 考核指标 分页
export const getStandardMetricsApi = (params: ReqStandardMetricsList) => {
  return GET<{ total: number; data: ResStandardMetricsItem[] }>(
    '/facility/check/checkTarget/page',
    params,
  )
}
export type ReqDleStandardMetrics = number[]
// 考核指标 删除
export const deleteStandardMetricsApi = (params: ReqDleStandardMetrics) => {
  return POST('/facility/check/checkTarget/delete', params)
}
export type ReqStandardMetricsStatus = { id: number; status: number }
// 考核指标 启用禁用核查计划
export const setStandardMetricsStatus = (params: ReqStandardMetricsStatus) => {
  return GET('/facility/check/checkTarget/enableStatus', params)
}
// 考核指标 添加
export type ReqAddStandardMetrics = {
  checkMethod: string //检查方法
  checkPlanId: number // 核查计划id
  checkProfessionCategoryId: number // 专业类别Id
  endDate: string // 截至日期
  checkFrequency: number // 检查频次
  frequencyUnit: 1 | 2 | 3 | 4 | 5 | 6 //频次单位,1-天,2-周,3-月,4-季度,5-半年,6-年
  generationMethod: 1 | 2 // 生成方式,1-按频次生成,2-手动生成
  targetImg: string[]
  targetName: string
  targetRequire: string
  targetScore: number
  frequencyStartDate: string
}
export const addStandardMetricsApi = (params: ReqAddStandardMetrics) => {
  return POST('/facility/check/checkTarget/save', params)
}
// 考核指标 修改
export type ReqUpdateStandardMetrics = {
  checkMethod: string
  endDate: string
  id: number
  targetImg: string
  targetName: string
  targetRequire: string
  targetScore: number
  checkFrequency?: number // 检查频次
  frequencyUnit?: number //频次单位,1-天,2-周,3-月,4-季度,5-半年,6-年
  frequencyStartDate?: string
}
export const updateStandardMetricsApi = (params: ReqUpdateStandardMetrics) => {
  return POST('/facility/check/checkTarget/update', params)
}
// 考核指标 文件上传地址
export const StandardMetricsUploadUrl = '/facility/asset/assetDeviceLedger/upload'
// 考核指标 生成指标任务
export const createMetricsTaskApi = (id: number) => {
  return GET(`/facility/check/checkTarget/generateCheckTask/${id}`)
}
// 考核指标 下载导入模板
export const downloadMetricsimportExcelTemplate = () => {
  return GET('/facility/check/checkTarget/importExcelTemplate', {}, 'blob')
}
/** 考核指标 导入 */
export const importStandardMetricsApi = (params: { file: File }) => {
  return POSTFORM('/facility/check/checkTarget/importExcel', params, 'blob')
}
export type ReqExportStandardMetrics = {
  checkPlanId?: number // 核查计划id
  checkProfessionCategoryId?: number // 专业类别id
  checkRange?: 1 | 2 //核查范围,1-总部,2-项目
  enableStatus?: 0 | 1 //启用状态,0-禁用,1-启用
  generationMethod?: 1 | 2 //生成方式,1-按频次生成,2-手动生
  targetName?: string //指标名称
}
/** 考核指标 导出 */
export const exportStandardMetricsApi = (params: ReqExportStandardMetrics) => {
  return GET('/facility/check/checkTarget/export', params, 'blob')
}
