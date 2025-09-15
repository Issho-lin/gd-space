/*
 * @Author: linqibin
 * @Date: 2024-10-09 16:41:32
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-19 16:36:14
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, POSTFORM } from '@/utils/request'

export type ReqEmployeePage = PageType & {
  projectId?: number
  enterpriseUserName?: string
}

export type ResEmployeePage = {
  addAdmin: boolean
  address: string
  cardNo: string
  cardType: number
  createTime: number
  education: number
  enterpriseId: number
  enterpriseName: string
  enterpriseUserName: string
  id: number
  nativePlace: string
  projectId: number
  projectName: string
  remark: string
  sex: number
  telephone: string
  updateTime: number
}

export const getEmployeePageApi = (params: ReqEmployeePage) => {
  return GET<{ total: number; records: ResEmployeePage[] }>(
    '/account/enterpriseManagement/getEmployeePage',
    params,
  )
}

export type ReqAddEmployee = {
  projectId: number
  enterpriseId: number
  telephone: string
  enterpriseUserName: string
  sex: number
  cardType: number
  cardNo: string
  nativePlace: string
  address: string
  education: string
  remark: string
}
export const addEmployeeApi = (params: ReqAddEmployee) => {
  return POST('/account/enterpriseManagement/saveEmployee', params)
}

export type ReqUpdateEmployee = ReqAddEmployee & { id: number }
export const updateEmployeeApi = (params: ReqUpdateEmployee) => {
  return POST('/account/enterpriseManagement/updateEmployee', params)
}

export const deleteEmployeeApi = (params: { id: number }) => {
  return GET('/account/enterpriseManagement/deleteEmployee', params)
}

export type ReqEmployeeList = {
  enterpriseId?: number
  enterpriseUserName?: string
  addAdmin?: boolean
  projectId?: number
}
export type ResEmployeePageList = {
  addAdmin: boolean
  address: string
  cardNo: string
  cardType: number
  createTime: number
  education: number
  enterpriseId: number
  enterpriseName: string
  enterpriseUserName: string
  id: number
  nativePlace: string
  projectId: number
  projectName: string
  remark: string
  sex: number
  telephone: string
  updateTime: number
}
export const getEmployeeListApi = (params: ReqEmployeeList) => {
  return GET<ResEmployeePageList[]>('/account/enterpriseManagement/getEmployeeList', params)
}

export type ReqSaveAdmin = {
  employeeList: string
}
export const saveAdminApi = (params: ReqSaveAdmin) => {
  return POST('/account/enterpriseManagement/saveAdmin', params)
}

export const deleteAdmin = (params: { id: number }) => {
  return GET('/account/enterpriseManagement/deleteAdmin', params)
}

export const downloadEmployeeExcelTemplateApi = () => {
  return GET('/account/enterpriseManagement/exportEmpTemplate', {}, 'blob')
}

export type ReqImportEmployee = {
  file: File
  projectId?: number
  building?: number
}

export const importEmployeeExcelApi = (params: ReqImportEmployee) => {
  return POSTFORM('/account/enterpriseManagement/importEmployee', params, 'blob')
}
