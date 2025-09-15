/*
 * @Author: liuyue
 * @Date: 2023-06-14 14:08:30
 * @LastEditors: liuyue
 * @LastEditTime: 2023-06-26 11:23:38
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

export type ExaminePage = {
  pageSize: number
  pageNum: number
}

/** 分页查询审批流 */
export const fetchExaminePageApi = (params: ExaminePage) => {
  return GET('/facility/assetapprover/page', params)
}

export type EditExamine = {
  id: string
  handlingMethod: number
  employees?: any[]
  roles?: any[]
}
/** 编辑审批人 */
export const EditExamineApi = (params: EditExamine) => {
  return POST('/facility/assetapprover/saveAssetApprover', params)
}

export type EnableExamine = {
  id: number
  status: number
}

/** 启用/停用审批流 */
export const EnableExamineApi = (params: EnableExamine) => {
  return GET('/facility/assetapprover/enableAssetApprove', params)
}

/** 查询审批流配置信息 */
export const fetchAssetApproverApi = (params: { id: string }) => {
  return GET('/facility/assetapprover/queryAssetApprover', params)
}

export type EmployeeList = {
  searchKey?: string
  employeeOrg: number
}

/** 员工列表 */
export const fetchEmployeeListApi = (params: EmployeeList) => {
  return GET('/account/employee/list', params)
}
