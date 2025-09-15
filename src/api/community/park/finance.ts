/*
 * @Author: linqibin
 * @Date: 2022-02-15 12:21:08
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:32:28
 * @Description: 财务管控接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export interface FetchListParams extends PageType {
  projectId?: number
}

export type FinanceListType = {
  id: number
  projectId: number
  projectName: string
  parkId: number
  parkingLotId: string
  parkName: string
  dayTime: string
  totalAmount: number
  cardAmount: number
  temporaryAmount: number
  errorAmount: number
  operatorId: number
  startTime: string
  endTime: string
  tranAmount: number
  cashAmount: number
  onlineAmount: number
  differenceAmount: number
  repairAmount: number
  auditStatus: number
}
// 财务管控-列表
export const fetchFinanceListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: FinanceListType[]
  }>('/platform/parkingFinance/page', params)
}

// 财务管控-获取清算起始时间
export const fetchFinanceClearTimeApi = (params: { projectId: number }) => {
  return GET<string>('/platform/parkingFinance/startTime', params)
}

export type ClearParams = {
  projectId: number
  // YYYY/MM/DD HH:mm:ss
  startTime: string
  endTime: string
}
// 财务管控-清算保存
export const saveFinanceClearApi = (params: ClearParams) => {
  return POST('/platform/parkingFinance/save', params)
}

export type ConfirmFinanceParams = {
  id: number
  repairAmount: number
}
// 财务管控-稽核确认
export const confirmFinanceApi = (params: ConfirmFinanceParams) => {
  return POST('/platform/parkingFinance/confirm', params)
}

export type AuditListType = {
  id: number
  parkId: number
  projectName: string
  parkingLotId: string
  parkName: string
  dayTime: string
  tranAmount: number
  cashAmount: number
  deductedAmount: number
  differenceAmount: number
  auditStatus: number
  operatorId: number
  operatorName: string
  auditUserName: string
  auditTime: string
}

export type ReviceFinanceParams = {
  projectId: number
  dayTime: string
  operatorId: number
}

// 财务管控-复核
export const reviewFinanceApi = (params: ReviceFinanceParams) => {
  return POST('/platform/parkingFinance/review', params)
}

// 月卡稽核
export const fetchCardAuditListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: AuditListType[]
  }>('/platform/parkingCardAudit/page', params)
}

export type ConfirmAuditParams = {
  id: number
  // tranAmount: number
  // cashAmount: number
  // deductedAmount: number
  // differenceAmount: number
  repairAmount: number
}

export const confirmCardAuditApi = (params: ConfirmAuditParams) => {
  return POST('/platform/parkingCardAudit/confirm', params)
}

// 临停稽核
export const fetchTempAuditListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: AuditListType[]
  }>('/platform/parkingTempAudit/page', params)
}

export const confirmTempAuditApi = (params: ConfirmAuditParams) => {
  return POST('/platform/parkingTempAudit/confirm', params)
}

export interface FetchFinanceDetailParams extends PageType {
  projectId?: number
  dayTime?: string
}

// 财务详情-月卡
export type FinanceCardListType = {
  id: number
  userName: string
  packageId: number
  parkingCardId: number
  createTime: string
  packageName: string
  tranAmount: string
  cashAmount: string
  deductedAmount: string
  payType: string
  payTypeName: string
  operatorId: number
  operatorName: string
  carPlate: string
}
export const fetchFinanceCardListApi = (params: FetchFinanceDetailParams) => {
  return GET<{
    total: number
    data: FinanceCardListType[]
  }>('/platform/parkingFinance/packageBusPage', params)
}
// 财务详情-临停
export type FinanceTempListType = {
  id: number
  plate: string
  payTime: string
  tranId: string
  parkingLotId: string
  parkName: string
  tranAmount: number
  deductedAmount: number
  cashAmount: number
  stayLasts: string
  payType: number
  operatorName: string
}
export const fetchFinanceTempListApi = (params: FetchFinanceDetailParams) => {
  return GET<{
    total: number
    data: FinanceTempListType[]
  }>('/platform/parkingFinance/tempPage', params)
}

// 财务详情-异常
export type FinanceAbnormalListType = {
  parkName: string
  projectId: number
  projectName: string
  parkingLotId: string
  plate: string
  cardType: number
  errorType: number
  inLaneId: string
  inLaneName: string
  inTime: string
  inPicture: string
  inPicture2: string
  outLaneId: string
  outLaneName: string
  outTime: string
  outPicture: string
  outPicture2: string
  tranAmount: number
  cashAmount: number
  deductedAmount: number
  payType: number
  payTime: string
}
export const fetchFinanceAbnormalListApi = (params: FetchFinanceDetailParams) => {
  return GET<{
    total: number
    data: FinanceAbnormalListType[]
  }>('/platform/parkingFinance/errorPage', params)
}

export interface FetchTempAuditDetailParams extends PageType {
  parkId: number
  dayTime: string
  operatorId: number
}

export type TempAuditDetailType = {
  id: number
  plate: string
  payTime: string
  tranId: string
  projectName: string
  parkingLotId: string
  parkName: string
  tranAmount: number
  deductedAmount: number
  cashAmount: number
  stayLasts: string
  payType: number
  payTypeName: string
  createUserName: string
  outTime: string
  outLaneName: string
}

// 临停稽核详情
export const fetchTempAuditDetailApi = (params: FetchTempAuditDetailParams) => {
  return GET<{
    total: number
    data: TempAuditDetailType[]
  }>('/platform/parkingTempAudit/tempDetailPage', params)
}

export interface FetchCardAuditDetailParams extends PageType {
  parkingLotId: string
  dayTime: string
  operatorId: number
}
export type CardAuditDetailType = FinanceCardListType
// 月卡稽核详情
export const fetchCardAuditDetailApi = (params: FetchCardAuditDetailParams) => {
  return GET<{
    total: number
    data: CardAuditDetailType[]
  }>('/platform/parkingCardAudit/detailPage', params)
}
