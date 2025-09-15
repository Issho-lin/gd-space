/*
 * @Author: linqibin
 * @Date: 2022-04-18 19:39:31
 * @LastEditors: liuyue
 * @LastEditTime: 2022-05-16 15:55:01
 * @Description: 安防巡更任务列表api
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST, PUT } from '@/utils/request'

export interface FetchPatrolJobParams extends PageType {
  projectId?: number
  searchKey?: string
  jobTime?: string
}
export type PatrolJobListType = {
  projectId: number
  projectName: string
  name: string
  id: number
  patrolId: number
  jobTime: string
  startTime: string
  endTime: string
  deviceCount: number
  executorId: number
  executorName: string
  status: number
  type: number
}
// 查询巡更任务列表
export const fetchPatrolJobListApi = (params: FetchPatrolJobParams) => {
  return GET<{
    total: number
    data: PatrolJobListType[]
  }>('/platform/patrol/job/page', params)
}

export interface PatrolJobDetailType extends PatrolJobListType {
  deviceAndStandard: {
    id: number
    patrolId: number
    devId: number
    deviceId: string
    deviceName: string
    buildId: number
    buildName: string
    spaceName: string
    longitude: string
    latitude: string
    deviceStatus: number
    checkTime: number
    imagePath: string
    standardParentId: number
    standardParentName: string
    standardChildrenId: number
    standardChildrenName: string
    standardList: {
      standardId: number
      standardName: string
    }[]
  }[]
}
// 执行任务详情
export const fetchPatrolJobDetailApi = (params: { id: number }) => {
  return GET<PatrolJobDetailType>('/platform/patrol/job/one', params)
}

export interface FetchPatrolReportParams extends PageType {
  searchKey?: string
  jobTime?: string
  projectId?: number
}

export type PatrolReportType = {
  jobTime: string
  id: number
  projectName: string
  projectId: number
  name: string
  type: number
  finalStatus: string
  executorName: string
  errorStatus: number
}
// 查询巡更报告
export const fetchPatrolJobReportApi = (params: FetchPatrolReportParams) => {
  return GET<{
    total: number
    data: PatrolReportType[]
  }>('/platform/report/page', params)
}

export type FetchPatrolReportDetailParams = {
  projectId: number
  patrolId: number
  patrolDate: string
}

export type StandardVOListType = {
  standDesc: string
  status: number
  remark: string
}
export type PatrolReportDetailType = {
  name: string
  type: number
  jobTimeRangeVOList: {
    jobTimeRange: string
    errorNum: number
    executorNameVOList: {
      executorName: string
      executorId: number
      errorFlag: number
      handleTimeRange: string
      deviceNameVOList: {
        deviceName: string
        deviceId: string
        showVideoImage: string
        errorFlag: number
        standardVOList: StandardVOListType[]
      }[]
    }[]
  }[]
}
// 巡更报告详情
export const fetchPatrolReportDetailApi = (params: FetchPatrolReportDetailParams) => {
  return GET<PatrolReportDetailType>('/platform/report/detail', params)
}

export type UpdatePatroJobStatusParams = {
  id: number
  // 0：未开始，1：已完成，2：已超时，3：待执行
  status: number
}
// 巡更任务列表-开始巡更
export const updatePatrolJobStatusApi = (params: UpdatePatroJobStatusParams) => {
  return PUT('/platform/patrol/job/update', params)
}

// 巡更任务列表-添加处理时间
export const handlePatrolJobTimeApi = (params: { id: number }) => {
  return PUT('/platform/patrol/job/handleTime', params, 'json', { __NO_SURVEY__: true })
}

export type AddPatrolJobParams = {
  requestList: {
    jobId: number
    patrolDeviceId: number
    standardList: {
      standardId: number
      status: number
      remark: string
    }[]
  }[]
}
// 巡更任务列表-完成任务
export const addPatrolJobReportApi = (params: AddPatrolJobParams) => {
  return POST('/platform/report/add', params)
}
