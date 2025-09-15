import { GET, POST } from '@/utils/request'

export type ReqMonitorGroupPages = PageType & {
  productCode?: string
  queryParam?: string
  projectId?: number
}
export type ResMonitorGroupPages = {
  id: number
  groupName: string
  childId: number
  childName: string
  monitorNames: string
  creator: number
  createTime: string
  productCode: string
}
/**分页查询分类 */
export const getMonitorGroupPagesApi = (params: ReqMonitorGroupPages) => {
  return GET<{ records: ResMonitorGroupPages[]; total: number }>(
    '/platform/ibms/monitorGroup/getPage',
    params,
  )
}

export type ReqMonitorList = PageType & {
  productCode: string
  dataItemName?: string
}
export type ResMonitorList = {
  id: number
  productCode: string
  dataItemName: string
  unit: string
  dataItemCode: string
  keyValue: string
}
/** 根据产品查询属性 */
export const getMonitorListByProductCodeApi = (params: ReqMonitorList) => {
  return GET<{ records: ResMonitorList[]; total: number }>(
    '/platform/ibms/monitorGroup/getMonitorListByProductCode',
    params,
  )
}

export type ReqAddMonitorGroup = {
  id: number
  groupName: string
  childName: string
  projectId: number
  relatedList: {
    dataItemCode: string
    productCode: string
  }[]
}
/** 新增分组 */
export const addMonitorGroupApi = (params: ReqAddMonitorGroup) => {
  return POST('/platform/ibms/monitorGroup/addGroup', params)
}

export type ReqUpdateMonitorGroup = {
  /** 如果一级分类和二级分类同时存在，此处就填写二级分类的id */
  id: number
  groupName: string
  childName: string
  projectId: number
  relatedList: {
    dataItemCode: string
    productCode: string
  }[]
}
/** 更新分组 */
export const updateMonitorGroupApi = (params: ReqUpdateMonitorGroup) => {
  return POST('/platform/ibms/monitorGroup/updateGroup', params)
}

/** 删除分组 */
export const deleteMonitorGroupApi = (params: { id: number }) => {
  return POST('/platform/ibms/monitorGroup/deleteGroup', params)
}

export type ResGroupMonitorList = {
  groupId: number
  dataItemCode: string
  dataItemName: string
  productCode: string
  /** 是否显示，0-不显示，1-显示 */
  isHide: number
  /** 排序，0-排在最前面，以此类推 */
  sort: number
  keyValue: string
  unit: string
}
/** 查询分组对应的属性 */
export const getGroupMonitorListApi = (params: { id: number }) => {
  return GET<ResGroupMonitorList[]>('/platform/ibms/monitorGroup/getMonitorList', params)
}

export type ResGroupList = {
  id: number
  groupName: string
}
/** 查询一级分类列表 */
export const getMainGroupListApi = (params: { projectId: number }) => {
  return GET<ResGroupList[]>('/platform/ibms/monitorGroup/getGroupList', params)
}
