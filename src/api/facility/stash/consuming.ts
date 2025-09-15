/*
 * @Author: linqibin
 * @Date: 2023-08-11 17:42:23
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-11 18:05:27
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type ReqEmpReqPages = PageType & {
  searchValue?: string
}

export type ResEmpReqPages = {
  borrowList: {
    applyQty: number
    applyTime: string
    brand: string
    expectedReturnDate: string
    materialClassification: number
    materialClassificationName: string
    materialCode: string
    materialName: string
    materialSpecs: string
  }[]
  employeeDepartment: string
  employeeName: string
  employeeNo: string
  employeePhone: string
  lastTime: string
  requisitionList: {
    applyNum: number
    brand: string
    materialClassification: number
    materialClassificationName: string
    materialCode: string
    materialName: string
    materialSpecs: string
    submissionTime: string
  }[]
  requisitionType: string
  userId: number
}

export const getEmpReqPagesApi = (params: ReqEmpReqPages) => {
  return GET<{
    total: number
    data: ResEmpReqPages[]
  }>('/facility/storehouse/maintenanceRequisition/empReqList', params)
}

export const getEmpReqDetailApi = (params: { userId: number }) => {
  return GET<ResEmpReqPages>(
    '/facility/storehouse/maintenanceRequisition/empReqDetailByUserId',
    params,
  )
}
