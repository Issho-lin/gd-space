/*
 * @Author: linqibin
 * @Date: 2023-07-05 09:30:01
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-05 09:40:26
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ResWorkCodingRule = {
  id: number
  projectId: number
  projectName: string
  workTypeCode: number
  workTypeName: string
  workRule: string
  preview: string
  remark: string
  updateTime: string
}
/** 分页查询编码规则 */
export const getWorkCodingRulePagesApi = (params: PageType) => {
  return GET<{
    total: number
    records: ResWorkCodingRule[]
  }>('/facility/workCodingRule/getPage', params)
}

export type ReqAddWorkCodingRule = {
  projectId: number
  projectName: string
  workTypeCode: number
  workTypeName: string
  workRule: string
  preview: string
  remark: string
}
/** 新增编码规则 */
export const addWorkCodingRuleApi = (params: ReqAddWorkCodingRule) => {
  return POST('/facility/workCodingRule/saveRule', params)
}

export type ReqUpdateWorkCodingRule = {
  id: number
  workRule: string
  preview: string
  remark: string
}
/** 更新编码规则 */
export const updateWorkCodingRuleApi = (params: ReqUpdateWorkCodingRule) => {
  return POST('/facility/workCodingRule/updateRule', params)
}

export type ReqWorkCodingRule = {
  projectId: number
  workTypeCode: number
}
/** 查询编码规则 */
export const getWorkCodingRuleApi = (params: ReqWorkCodingRule) => {
  return GET<ResWorkCodingRule>('/facility/workCodingRule/getRule', params)
}
