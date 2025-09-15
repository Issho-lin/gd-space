/*
 * @Author: linqibin
 * @Date: 2023-05-25 18:02:24
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-29 09:53:42
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqClassesPage = PageType & {
  classesName?: string
  projectId: number
}

export type ResClasses = {
  classesAlias: string
  classesColour: string
  classesFontColor: string
  classesName: string
  classesTimeSlot: string
  workClockInTime: string
  closingClockInTime: string
  createId: number
  createTime: string
  deleteFlag: number
  id: number
  projectId: number
  projectName: string
  tenantId: number
  updateId: number
  updateTime: string
  isEdit: boolean
}
/** 查询班次列表--分页 */
export const fetchClassesPagesApi = (params: ReqClassesPage) => {
  return GET<{
    total: number
    data: ResClasses[]
  }>('/facility/schedulingClassesManage/page', params)
}

export type ReqAddClasses = {
  classesAlias: string
  workClockInTime: string
  closingClockInTime: string
  classesColour: string
  classesFontColor: string
  classesName: string
  classesTimeSlot: string
  projectId: number
  projectName: string
}
/** 新增班次 */
export const addClassesApi = (params: ReqAddClasses) => {
  return POST('/facility/schedulingClassesManage/save', params)
}

export type ReqUpdateClasses = ReqAddClasses & {
  id: number
}
/** 编辑班次 */
export const updateClassesApi = (params: ReqUpdateClasses) => {
  return POST('/facility/schedulingClassesManage/update', params)
}

export type ReqDeleteClasses = {
  id: number
}
/** 删除班次 */
export const deleteClassesApi = (params: ReqDeleteClasses) => {
  return GET('/facility/schedulingClassesManage/delete', params)
}

export type ReqClassesList = {
  projectId?: number
}

/** 查询所有有效的班次列表 */
export const fetchClassesListApi = (params: ReqClassesList) => {
  return GET<ResClasses[]>('/facility/schedulingClassesManage/queryAllList', params)
}
