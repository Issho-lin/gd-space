/*
 * @Author: linqibin
 * @Date: 2024-07-29 15:05:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-30 15:50:44
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqDutyPersonPage = PageType & {
  projectId: number
  addressName?: string
  dutyLeader?: string
}

export type ResDutyPersonPage = {
  dutyId: number
  dutyTime: string
  addressName: string
  dutyLeader: string
  dutyLeaderId: number
  telephone: string
  personName: string
  personTelephone: string
  startTime: string
  endTime: string
  areaCode: string
  buildingId: number
  personList: {
    personId: number
    personName: string
    telephone: string
  }[]
}

export const getDutyPersonPagesApi = (params: ReqDutyPersonPage) => {
  return GET<{ total: number; data: ResDutyPersonPage[] }>(
    '/operation/reserve/duty/dutyPersonPage',
    params,
  )
}

export type ReqAddDutyPerson = {
  projectId: number
  startTime: string
  endTime: string
  areaCode: string
  areaName: string
  buildingId: number
  buildingName: string
  dutyLeader: string
  dutyLeaderId: number
  telephone: string
  personList: {
    personName: string
    telephone: string
    personId: number
  }[]
}
export const addDutyPersonApi = (params: ReqAddDutyPerson) => {
  return POST('/operation/reserve/duty/add', params)
}

export type ReqUpdateDutyPerson = ReqAddDutyPerson & {
  dutyId: number
}
export const updateDutyPersonApi = (params: ReqUpdateDutyPerson) => {
  return POST('/operation/reserve/duty/update', params)
}

export type ReqDeleteDutyPerson = {
  dutyIdList: number[]
}
export const deleteDutyPersonApi = (params: ReqDeleteDutyPerson) => {
  return POST('/operation/reserve/duty/delete', params)
}
