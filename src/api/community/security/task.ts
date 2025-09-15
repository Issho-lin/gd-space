/*
 * @Author: liuyue
 * @Date: 2022-04-07 15:35:57
 * @LastEditors: liuyue
 * @LastEditTime: 2022-05-05 15:16:14
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST, PUT, DELETE } from '@/utils/request'

export type FetchTaskEquipmentParams = {
  projectId: number
  searchKey?: string
}

export const fetchTaskEquipmentApi = (params: FetchTaskEquipmentParams) => {
  return GET('/platform/videoDeviceSpace/list', params)
}

export type FetchTaskEmployeeParams = {
  projectId: number
  searchKey?: string
}

export const fetchTaskEmployeeApi = (params: FetchTaskEmployeeParams) => {
  return GET('/account/employee/project/list', params)
}

export type FetchVideoCheckStandardParams = {
  projectId: number
}

export const fetchVideoCheckStandardApi = (params: FetchVideoCheckStandardParams) => {
  return GET('/platform/videoCheckStandard/standardTree', params)
}

export type AddTaskParams = {
  type: number
  projectId: number
  projectName: string
  name: string
  startTime: string
  endTime: string
  modeType: string
  cycleConfig: {
    cycleType: number
    cycleDay?: string
    startTime?: string
    endTime?: number
    checkTime: string
    timeList: any[]
  }
  devices?: any[]
  personList: any[]
}

export const dispatchAddTaskApi = (params: AddTaskParams) => {
  return POST('/platform/patrol/add', params)
}

export type FetchTaskListParams = {
  projectId?: number
  searchKey?: string
  pageNum?: number
  pageSize?: number
  status?: number
}

export const fetchTaskListApi = (params: FetchTaskListParams) => {
  return GET<{ total: number; data: any[] }>('/platform/patrol/page', params)
}

export type taskChangeParams = {
  patrolId?: number
  openFlag?: number
}

export const taskChangeApi = (params: taskChangeParams) => {
  return PUT('/platform/patrol/change', params)
}

export const deleteTaskApi = (params: { id: number }) => {
  return DELETE(`/platform/patrol/delete/${params}`)
}

export type FetchTaskDetailParams = {
  id?: number
}

export const fetchTaskDetailApi = (params: FetchTaskDetailParams) => {
  return GET('/platform/patrol/one', params)
}

export const deleteDeviceApi = (params: { id: number }) => {
  return DELETE(`/platform/patrol/delete/device/${params}`)
}

export type UpdateTaskParams = {
  id: number
  type: number
  projectId: number
  projectName: string
  name: string
  startTime: string
  endTime: string
  modeType: string
  cycleConfig: {
    cycleType: number
    cycleDay?: string
    startTime?: string
    endTime?: number
    checkTime: string
    timeList: any[]
    id: number
  }
  devices?: any[]
  personList: any[]
}

export const dispatchUpdateTaskApi = (params: UpdateTaskParams) => {
  return PUT('/platform/patrol/update', params)
}
