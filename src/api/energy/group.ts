import { GET, POST } from '@/utils/request'

// 模型分组 分页
export type ReqModelGroupPageData = PageType & {
  searchKey?: string
  projectId: string
}
export type ResModelGroupPageData = {
  id: number
  groupName: string
  groupCode: string
  modelCount: number
  updateTime: string
  modifier: string
  modelList: {
    modelName: string
    energyTypeId: number
  }[]
}
export const fetchModelGroupPageDataApi = (params: ReqModelGroupPageData) => {
  return GET<{ total: number; data: ResModelGroupPageData[] }>(
    '/platform/energy/modelgroup/page',
    params,
  )
}
// 模型分组 模型列表
export type ReqModelGroupList = {
  projectId: number
  searchKey?: string
}
export type ResModelGroupList = {
  id: number
  groupName: string
}
export const fetchModelGroupListApi = (params: ReqModelGroupList) => {
  return GET<ResModelGroupList[]>('/platform/energy/modelgroup/list', params)
}
// 模型授权 授权列表
export type ReqModelAuthList = PageType & {
  searchKey?: string
}
export type ResModelAuthList = {
  id: number
  modelCount: number
  employeeName: string
  authorizeStatus: number
}
export const fetchModelAuthListApi = (params: ReqModelAuthList) => {
  return GET<{ total: number; data: ResModelAuthList[] }>(
    '/platform/energy/modelAuthorize/page',
    params,
  )
}
// 模型分组 新增分组
export type ReqModelGroupCreate = {
  groupName: string
  modelIds: number[]
  projectId: number
  projectName?: string
}
export const fetchModelGroupCreateApi = (params: ReqModelGroupCreate) => {
  return POST('/platform/energy/modelgroup/add', params)
}
// 模型分组 编辑分组
export type ReqModelGroupUpdate = {
  id: string
  modelIds: number[]
  groupName: number
}
export const fetchModelGroupUpdateApi = (params: ReqModelGroupUpdate) => {
  return POST('/platform/energy/modelgroup/update', params)
}
// 模型分组 编辑分组
export type ReqModelGroupDelete = {
  groupIds: number[]
}
export const fetchModelGroupDeleteApi = (params: ReqModelGroupDelete) => {
  return POST('/platform/energy/modelgroup/delete', params)
}

// 模型分组 模型授权
export type AuthUserList = {
  userType: number
  employeeName: string
  employeeId: number
  employeeCode: string
}
export type ReqModelAuthCreate = {
  modelIds: number[]
  userList: AuthUserList[]
}
export const fetchModelAuthCreateApi = (params: ReqModelAuthCreate) => {
  return POST('/platform/energy/modelAuthorize/add', params)
}
// 模型分组 模型授权
export type ReqModelAuthUpdate = {
  modelIds: number[]
  authorizeId: number
}
export const fetchModelAuthUpdateApi = (params: ReqModelAuthUpdate) => {
  return POST('/platform/energy/modelAuthorize/update', params)
}

export type ReqModelAuthChange = {
  projectId: number
  authorizeStatus: number
}
export const fetchModelAuthChangeApi = (params: ReqModelAuthChange) => {
  return POST('/platform/energy/modelAuthorize/openOrClose', params)
}
export type ReqModelAuthState = {
  projectId: number
}
export const fetchModelAuthStateApi = (params: ReqModelAuthState) => {
  return GET<{ authorizeStatus: number }>(
    '/platform/energy/modelAuthorize/getModelAuthorizeVO',
    params,
  )
}
export const fetchModelAuthCancelApi = (params: {
  authorizeId: number
  authorizeStatus: number
}) => {
  return POST('/platform/energy/modelAuthorize/cancel', params)
}
