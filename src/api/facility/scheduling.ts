/*
 * @Author: linqibin
 * @Date: 2023-05-31 18:45:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-21 08:52:34
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, POSTFORM } from '@/utils/request'

export type ReqSchedulingPage = PageType & {
  projectId: number
  searchKey?: string
  timeType: string
  startDay: string
  endDay: string
}
export type ResScheduling = {
  employeeCode: string
  employeeId: number
  employeeName: string
  schedulingManageVOList: {
    classesColour: string
    classesFontColor: string
    classesName: string
    classesTimeSlot: string
    employeeCode: string
    employeeId: number
    employeeName: string
    id: number
    schedulingClassesManageId: number
    schedulingTime: string
    timeType: string
  }[]
}
/** 查询排班--分页 */
export const fetchSchedulingPagesApi = (params: ReqSchedulingPage) => {
  return POST<ResScheduling[]>('/facility/schedulingManage/queryList', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ReqAddSchedulingPerson = {
  employeeCode: string
  employeeId: number
  employeeName: string
  projectId: number
  projectName: string
}
/** 添加人员 */
export const addSchedulingPersonApi = (params: ReqAddSchedulingPerson[]) => {
  return POST('/facility/schedulingManage/save', params)
}

export type ReqEditScheduling = {
  employeeCode: string
  employeeId: number
  employeeName: string
  projectId: number
  projectName: string
  schedulingClassesManageId: number
  schedulingTime: string
  timeType: string
}
/** 编辑排班-设置班次 */
export const editSchedulingApi = (params: ReqEditScheduling) => {
  return POST('/facility/schedulingManage/update', params)
}

export type ReqExportScheduling = {
  projectId: number
  searchKey?: string
  timeType: string
  startDay?: string
  endDay?: string
}
/** 导出排班 */
export const exportSchedulingApi = (params: ReqExportScheduling) => {
  return POST('/facility/schedulingManage/exportExcel', params, 'blob')
}

export type ResImport = {
  file: File
  projectId?: number
}
/** 导入排班 */
export const importSchedulingApi = (params: ResImport) => {
  return POSTFORM('/facility/schedulingManage/importExcel', params, 'blob')
}

export type ReqDownloadTemplate = {
  timeType: 'week' | 'month'
}
/** 下载排班模板-按周 */
export const downloadSchedulingTemplateByWeekApi = (params: { projectId: number }) => {
  return GET('/facility/schedulingManage/exportExcelTemplateByWeek', params, 'blob')
}
/** 下载排班模板-按月 */
export const downloadSchedulingTemplateByMonthApi = (params: { projectId: number }) => {
  return GET('/facility/schedulingManage/exportExcelTemplateByMonth', params, 'blob')
}

export type ReqDutyRecord = {
  projectId: number
  searchKey?: string
}

export type ResDutyRecord = {
  actualDutyNum: number
  attendanceRate: string
  employeeCode: string
  employeeName: string
  shouldDutyNum: number
  waitDutyNum: number
  schedulingManageVOList: {
    classesColour: string
    classesFontColor: string
    classesName: string
    classesTimeSlot: string
    clockInStatus: number
    clockInTime: string
    employeeCode: string
    employeeId: number
    employeeName: string
    id: number
    schedulingClassesManageId: number
    schedulingTime: string
    timeType: string
    isWaitingClockIn: boolean
  }[]
}
/** 值班记录查询-分页 */
export const getDutyRecordsApi = (params: ReqDutyRecord) => {
  return POST<ResDutyRecord[]>('/facility/schedulingManage/queryDutyRecords', params)
}

/** 值班记录-导出 */
export const exportDutyRecordApi = (params: ReqDutyRecord) => {
  return POST('/facility/schedulingManage/exportDutyRecords', params, 'blob')
}
