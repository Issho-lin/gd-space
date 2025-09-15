/**
 * 设备设施运维管理-品质核查-基础配置-专业类别
 */
import { GET, POST, POSTFORM } from '@/utils/request'
export type ReqMajorClassifyTree = { classificationName?: string }
export type ResMajorClassifyTree = {
  id: number
  tenantId: number
  classificationName: string
  code: string
  level: number
  parentId: null | number
  parentName: null | string
  isDefault: number // 0-默认 1-非默认
  hasChild: boolean
  children: ResMajorClassifyTree[]
  disabled?: boolean
}
/** 树形查询 品质核查 专业类别 分类 */
export const getMajorClassifyTreeApi = (params: ReqMajorClassifyTree) => {
  return GET<ResMajorClassifyTree[]>('/facility/check/checkProfessionCategory/getTree', params)
}
export type ResImportMajorClassify = { file: File }
/** 导入 品质核查 专业类别 */
export const importMajorClassifyApi = (params: ResImportMajorClassify) => {
  return POSTFORM('/facility/check/checkProfessionCategory/importExcel', params, 'blob')
}
/** 导出 品质核查 专业类别  \*/
export const ExportMajorClassifyApi = () => {
  return GET('/facility/check/checkProfessionCategory/export', {}, 'blob')
}
/** 导入 品质核查 专业类别 模板*/
export const importTemplateMajorClassifyApi = () => {
  return GET('/facility/check/checkProfessionCategory/importExcelTemplate', {}, 'blob')
}
export type ReqAddMajorClassify = {
  level: number //  问题层级 1-一级问题 2-二级问题 3-三级问题 4-四级问题
  classificationName: string // 问题名称
  parentId: number // 父级问题id
  parentName: string // 父级问题名称
}
/** 新增 品质核查 专业类别 */
export const addMajorClassifyApi = (params: ReqAddMajorClassify) => {
  return POST('/facility/check/checkProfessionCategory/save', params)
}
export type ReqEditMajorClassify = { id: number; classificationName: string }
/** 编辑 品质核查 专业类别 */
export const editMajorClassifyApi = (params: ReqEditMajorClassify) => {
  return POST('/facility/check/checkProfessionCategory/update', params)
}
export type ReqDeleteMajorClassify = { id: number }
/** 删除 品质核查 专业类别 */
export const deleteMajorClassifyApi = (params: ReqDeleteMajorClassify) => {
  return POST('/facility/check/checkProfessionCategory/delete', params)
}
/**
 * 设备设施运维管理-品质核查-基础配置-问题分类
 */
export type ReqQuestionClassifyTree = { classificationName?: string }
export type ResQuestionClassifyTree = {
  id: number
  tenantId: number
  classificationName: string
  classificationCode: string
  level: number
  parentId: null | number
  parentName: null | string
  isDefault: number // 0-默认 1-非默认
  hasChild: boolean
  children: ResQuestionClassifyTree[]
  disabled?: boolean
}
/** 树形查询 品质核查 问题分类 分类 */
export const getQuestionClassifyTreeApi = (params: ReqQuestionClassifyTree) => {
  return GET<ResQuestionClassifyTree[]>('/facility/checkProblemCategory/getTree', params)
}
export type ResImportQuestionClassify = {
  file: File
}
/** 导入 品质核查 问题分类 */
export const importQuestionClassifyApi = (params: ResImportQuestionClassify) => {
  return POSTFORM('/facility/checkProblemCategory/importCheckProblemCategory', params, 'blob')
}
/** 导出 品质核查 问题分类  \*/
export const ExportQuestionClassifyApi = () => {
  return GET('/facility/checkProblemCategory/exportCheckProblemCategory', {}, 'blob')
}
/** 导入 品质核查 问题分类 模板*/
export const importTemplateQuestionClassifyApi = () => {
  return GET('/facility/checkProblemCategory/exportExcel', {}, 'blob')
}
export type ReqAddQuestionClassify = {
  saveType: number // 1-新增同级 2-新增下级
  level: number //  问题层级 1-一级问题 2-二级问题 3-三级问题 4-四级问题
  classificationName: string // 问题名称
  parentId: number // 父级问题id
  parentName: string // 父级问题名称
}
/** 新增 品质核查 问题分类 */
export const addQuestionClassifyApi = (params: ReqAddQuestionClassify) => {
  return POST('/facility/checkProblemCategory/save', params)
}
export type ReqEditQuestionClassify = { id: number; classificationName: string }
/** 编辑 品质核查 问题分类 */
export const editQuestionClassifyApi = (params: ReqEditQuestionClassify) => {
  return POST('/facility/checkProblemCategory/update', params)
}
export type ReqDeleteQuestionClassify = { id: number }
/** 删除 品质核查 问题分类 */
export const deleteQuestionClassifyApi = (params: ReqDeleteQuestionClassify) => {
  return POST('/facility/checkProblemCategory/delete', params)
}
/**
 * 设备设施运维管理-品质核查-基础配置-基础配置
 */
export type ResConfig = {
  id?: number
  deductPointsLimit?: number
  bonusPointsLimit?: number
}
/** 查询 品质核查 基础配置 */
export const getConfigApi = () => {
  return GET<ResConfig>('/facility/checkBasicSetting/queryByTenant')
}
export type ReqEditConfig = {
  id?: number // 基础配置id
  deductPointsLimit: number //扣分上线,1-无上限,2-指标分值
  bonusPointsLimit: number //加分上限,1-无上限,2-指标分值
}
/** 编辑 品质核查 基础配置 */
export const editConfigApi = (params: ReqEditConfig) => {
  return POST('/facility/checkBasicSetting/save', params)
}
export type ReqCheckTaskPages = PageType
export type ResCheckTaskPages = {
  id: number
  tenantId: number
  projectId: number
  handlers: string
  handlerNames: string
}
/** 查询 品质核查 基础配置 流程处理人 分页 */
export const getCheckTask = (params: ReqCheckTaskPages) => {
  return GET<{ total: number; data: ResCheckTaskPages[] }>(
    '/facility/checkTaskProject/page',
    params,
  )
}
export type ReqEditCheckTaskPages = {
  projectId: number
  checkTaskHandlers: {
    employeeId: number
  }
}
/** 编辑 品质核查 基础配置 流程处理人 */
export const editCheckTask = (params: ReqEditCheckTaskPages) => {
  return POST('/facility/checkTaskProject/save', params)
}
/** 删除 品质核查 基础配置 流程处理人 */
export const deleteCheckTask = (params: { id: number }) => {
  return GET('/facility/checkTaskProject/delete', params)
}
