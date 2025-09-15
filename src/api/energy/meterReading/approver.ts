/*
 * @Author: linqibin
 * @Date: 2024-08-23 09:50:25
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-26 17:15:15
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqApproverConfigPages = PageType

export type ResApproverConfigPages = {
  id: number
  projectId: number
  projectName: string
  publicTaskPoolDispatcher: string
  publicTaskPoolDispatcherIds: string
  publicTaskPoolHandler: string
  publicTaskPoolHandlerIds: string
  taskApprover: string
  taskApproverIds: string
}
export const getApproverConfigPagesApi = (params: ReqApproverConfigPages) => {
  return GET<{ total: number; records: ResApproverConfigPages[] }>(
    '/platform/energy/meterReading/findConfigPage',
    params,
  )
}

export type ReqSaveOrUpdateApprover = {
  id?: number
  projectId: number
  projectName: string
  /** { userName: string, userId: string, type: string } */
  publicTaskPoolDispatcher: string
  publicTaskPoolHandler: string
  taskApprover: string
}

export const saveOrUpdateApproverApi = (params: ReqSaveOrUpdateApprover) => {
  return POST('/platform/energy/meterReading/saveOrUpdateApprover', params)
}

export const getApproverConfigDetailApi = (params: { id: number }) => {
  return GET<ResApproverConfigPages>('/platform/energy/meterReading/findConfigById', params)
}
