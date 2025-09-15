/*
 * @Author: linqibin
 * @Date: 2021-12-13 12:04:09
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 11:50:51
 * @Description: 员工数据接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST, POSTFORM, PUT, DELETE } from '@/utils/request'

export type FetchListParams = {
  pageNum?: number
  pageSize?: number
  employeeName?: string
  mobile?: string
  employeeJob?: string
  employeeOrg?: number
  searchKey?: string
  employeeIds?: string
}

export type ListType = {
  employeeId: number
  employeeCode: string
  employeeName: string
  mobile: string
  employeeJob: string
  employeeOrg: number
  orgName: string
  certificateType: number
  certificateCode: string
  gender: number
  genderName?: string
  nativePlace: string
  address: string
  birthday: any
  employeePhoto: string
  employeeEducation: number
  remark: string
  userId: number
}

export type AddOrUpdateParams = {
  employeeId?: number
  employeeName: string
  mobile?: string
  employeeJob?: string
  employeeOrg?: number
  certificateType?: number
  certificateCode?: string
  gender?: number
  nativePlace?: string
  address?: string
  birthday?: string
  employeePhoto?: string
  employeeEducation?: number
  remark?: string
}

export type DeleteParams = {
  employeeId: number
}

export type ImportParams = {
  file: File
  projectId?: number
  building?: number
}

export const fetchStaffListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/employee/page', params)
}

export const dispatchAddStaffApi = (params: AddOrUpdateParams) => {
  return POST('/account/employee/add', params)
}

export const dispatchUpdateStaffApi = (params: AddOrUpdateParams) => {
  return PUT('/account/employee/modify', params)
}

export const dispatchDeleteStaffApi = (params: DeleteParams) => {
  return DELETE(`/account/employee/del/${params.employeeId}`)
}

export const dispatchExportStaffExcelTemplateApi = () => {
  return GET('/account/employee/exportExcel', undefined, 'blob')
}

export const dispatchImportStaffExcelApi = (params: ImportParams) => {
  return POSTFORM('/account/employee/import', params, 'blob')
}

export const fetchStaffWithUserListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/employee/pageRelUser', params)
}
