/*
 * @Author: linqibin
 * @Date: 2024-08-02 18:10:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-09 11:42:02
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqEmergencyPages = PageType & {
  projectId: number
  reserveName?: string
}

export type ResEmergencyPages = {
  reserveId: number
  reserveName: string
  reserveDesc: string
  libId: number
}

export const getEmergencyPagesApi = (params: ReqEmergencyPages) => {
  return GET<{ total: number; records: ResEmergencyPages[] }>(
    '/operation/reserve/plan/page',
    params,
  )
}

export type ReqAddEmergy = {
  reserveName: string
  libId: number
  reserveDesc: string
}
export const addEmergencyApi = (params: ReqAddEmergy) => {
  return POST('/operation/reserve/plan/add', params)
}

export type ReqUpdateEmergency = ReqAddEmergy & {
  reserveId: number
}
export const updateEmergencyApi = (params: ReqUpdateEmergency) => {
  return POST('/operation/reserve/plan/update', params)
}

export const deleteEmergencyApi = (params: { reserveId: number }) => {
  return GET('/operation/reserve/plan/del', params)
}

export type ResReservePlan = {
  reserveId: number
  reserveName: string
}
export const getReservePlanApi = (params: { libId: number }) => {
  return GET<ResReservePlan[]>('/operation/reserve/plan/getReservePlan', params)
}

export const checkPlanApi = (params: { reserveId: number }) => {
  return GET<number>('/operation/reserve/record/checkPlan', params)
}

export type ReqStartPlan = {
  reserveId?: number
  deviceId: string
  recordDesc: string
  deviceName: string
  devicePosition: string
  areaCode: string
  areaName: string
  buildingId: number
  buildingName: string
  floorId: number
  floorName: string
}
export const startPlanApi = (params: ReqStartPlan) => {
  return POST<number>('/operation/reserve/record/startPlan', params)
}
