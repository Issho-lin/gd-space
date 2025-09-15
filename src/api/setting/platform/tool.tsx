import { GET, POST, POSTFORM } from '@/utils/request'

//组态列表
export type FetchGroupListParams = {
  projectId: number
}

export type groupListType = {
  id: number
  name: string
  thumb: string
}

export type AddOrUpdateGroupParams = {
  projectId: number
  name: string
  id: number
}

export type DeleteGroupParams = {
  id: number
}

export const fetchGroupOptionApi = (params: { projectId: number }) => {
  return GET<{
    data: any[]
  }>('/platform/ibms/zutai/group/list', params)
}

export const fetchGroupListApi = (params: FetchGroupListParams) => {
  return GET<{
    id: number
    name: string
    data: {
      id: number
      name: string
      recordList: groupListType[]
    }
  }>('/platform/ibms/zutai/group/listWithRecords', params)
}

export const fetchAllProductSubCategoryWithRecordApi = (params: { projectId: number }) => {
  return GET('/platform/ibms/zutai/record/getAllProductSubCategoryWithRecord', params)
}

export const dispatchAddGroupApi = (params: AddOrUpdateGroupParams) => {
  return POST('/platform/ibms/zutai/group/add', params)
}

export const dispatchUpdateGroupApi = (params: AddOrUpdateGroupParams) => {
  return POST('/platform/ibms/zutai/group/update', params)
}

export const dispatchDeleteGroupApi = (params: DeleteGroupParams) => {
  return POSTFORM('/platform/ibms/zutai/group/delete', params)
}

//图元管理
export type FetchImageCollectListParams = {
  projectId: number
  title?: string
}

export type imageCollectListType = {
  id: number
  projectId: number
  projectName: string
  title: string
  path: string
}

export type AddOrUpdateImageCollectParams = {
  projectId: number
  title: string
  path: string
  id: number
}

export type DeleteImageCollectParams = {
  id: number
}

export const fetchImageCollectListApi = (params: FetchImageCollectListParams) => {
  return GET<{
    total: number
    data: imageCollectListType[]
  }>('/platform/ibms/zutai/imageCollect/page', params)
}

export const dispatchAddImageCollectApi = (params: AddOrUpdateImageCollectParams) => {
  return POST('/platform/ibms/zutai/imageCollect/add', params)
}

export const dispatchUpdateImageCollectApi = (params: AddOrUpdateImageCollectParams) => {
  return POST('/platform/ibms/zutai/imageCollect/update', params)
}

export const dispatchDeleteImageCollectApi = (params: DeleteImageCollectParams) => {
  return POSTFORM('/platform/ibms/zutai/imageCollect/delete', params)
}

//组态模板
export type FetchTemplateListParams = {
  projectId: number
  name?: string
}

export type templateListListType = {
  id: number
  projectId: number
  projectName: string
  name: string
  remark: string
}

export type AddOrUpdateTemplateListParams = {
  projectId: number
  name: string
  id: number
}

export type DeleteTemplateListParams = {
  id: number
}

//获取项目下所有模板
export const fetchTemplateByProjectApi = (params: { projectId: number }) => {
  return GET('/platform/ibms/zutai/template/getTemplateList', params)
}

export const fetchTemplateListApi = (params: FetchTemplateListParams) => {
  return GET<{
    total: number
    data: templateListListType[]
  }>('/platform/ibms/zutai/template/page', params)
}

export const dispatchAddTemplateListApi = (params: AddOrUpdateTemplateListParams) => {
  return POST('/platform/ibms/zutai/template/add', params)
}

export const dispatchUpdateTemplateListApi = (params: AddOrUpdateTemplateListParams) => {
  return POST('/platform/ibms/zutai/template/update', params)
}

export const dispatchDeleteTemplateListApi = (params: DeleteTemplateListParams) => {
  return POSTFORM('/platform/ibms/zutai/template/delete', params)
}

//组态管理
export type FetchRecordListParams = PageType & {
  projectId: number
  templateId?: number
  groupId?: number
  productCategoryId?: number
  name?: string
}

export type recordListListType = {
  id: number
  name: string
  templateId: number
  groupId: number
  productCategoryId: number
  thumb: string
  remark: string
  deviceCount: number
}

export type AddOrUpdateRecordListParams = {
  projectId: number
  name: string
  templateId: number
  templateName?: string
  thumb?: string
  remark?: string
  groupId?: number
  productCategoryId?: number
  id?: number
}

export type DeleteRecordListParams = {
  id: number
}

export type SaveRecordDeviceParams = {
  recordId: number
  deviceList: any[]
}

export const fetchRecordListApi = (params: FetchRecordListParams) => {
  return GET<{
    total: number
    data: recordListListType[]
  }>('/platform/ibms/zutai/record/page', params)
}

export const dispatchAddRecordListApi = (params: AddOrUpdateRecordListParams) => {
  return POST('/platform/ibms/zutai/record/add', params)
}

export const dispatchUpdateRecordListApi = (params: AddOrUpdateRecordListParams) => {
  return POST('/platform/ibms/zutai/record/update', params)
}

export const dispatchDeleteRecordListApi = (params: DeleteRecordListParams) => {
  return POSTFORM('/platform/ibms/zutai/record/delete', params)
}

//获取指定客户端的菜单信息
export const fetchClientMenuResApi = (params: { menuClient: number }) => {
  return GET('/account/res/getClientMenuRes', params)
}

//发布组态到菜单
export type menuPublishParams = {
  recordId: number
  menuName: string
  clientType: string
  parentMenuId: number
  previewPath?: string
}

export const menuPublishApi = (params: menuPublishParams) => {
  return POST('/account/res/menuPublish', params)
}

//数据源设置
export type setDataSourceParams = {
  id: number
  slaveUrl: string
}

export const setDataSourceApi = (params: setDataSourceParams) => {
  return POST('/platform/ibms/zutai/record/setDataSource', params)
}

//数据模拟
export type setDataImitateParams = {
  recordId: number
  json: string
  type: string
}

export const getConfigurationByIdApi = (params: { id: number }) => {
  return GET('/platform/ibms/zutai/record/getConfigurationById', params)
}

export const setDataImitateApi = (params: setDataImitateParams) => {
  return POST('/platform/ibms/zutai/record/dataImitate', params, 'json', { __NO_SURVEY__: true })
}

export const getProductTreeApi = (params: { templateId: string }) => {
  return GET('/platform/ibms/zutai/templateVariable/getProductTree', params)
}

export const saveRecordDeviceApi = (params: SaveRecordDeviceParams) => {
  return POST('/platform/ibms/zutai/recordDevice/save', params)
}

export const getDevIdsByRecordIdApi = (params: { recordId: string }) => {
  return GET('/platform/ibms/zutai/recordDevice/getDevicesByRecordId', params)
}

//绑定点位（模板属性）
export type FetchTemplateVariableListParams = PageType & {
  templateId: number
  varName?: string
}

export type templateVariableListListType = {
  id: number
  templateId: number
  productCode: string
  productName: string
  categoryId: number
  categoryName: string
  subCategoryId: number
  subCategoryName: number
  varName: string
  varCode: string
  varType: string
  defaultValue: string
}

export type AddOrUpdateTemplateVariableListParams = {
  templateId: number
  projectId: number
  productCode: string
  varName: string
  varCode: string
  varType: number
  defaultValue?: string
  id?: number
}

export type DeleteTemplateVariableListParams = {
  ids: number[]
}

export const fetchTemplateVariableListApi = (params: FetchTemplateVariableListParams) => {
  return GET<{
    total: number
    data: templateVariableListListType[]
  }>('/platform/ibms/zutai/templateVariable/page', params)
}

export const dispatchAddTemplateVariableListApi = (
  params: AddOrUpdateTemplateVariableListParams,
) => {
  return POST('/platform/ibms/zutai/templateVariable/add', params)
}

export const dispatchUpdateTemplateVariableListApi = (
  params: AddOrUpdateTemplateVariableListParams,
) => {
  return POST('/platform/ibms/zutai/templateVariable/update', params)
}

export const dispatchDeleteTemplateVariableListApi = (params: DeleteTemplateVariableListParams) => {
  return POSTFORM('/platform/ibms/zutai/templateVariable/delete', params)
}

//组态模板-获取产品属性
export const getProductPropertiesApi = (params: { productCode: string }) => {
  return GET('/platform/ibms/zutai/template/getProductProperties', params)
}
