/*
 * @Author: linqibin
 * @Date: 2024-11-11 09:51:59
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-17 11:10:10
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

/*-------------------------------场馆基本信息---------------------------------------*/

export type ReqStadiumPages = PageType & {
  projectId?: number
  searchKey?: string
}

export type ResStadiumPages = {
  venueId: number
  projectId: number
  projectName: string
  venueName: string
  venueAddress: string
  venuePhone: string
  venueLink: string
  linkPhone: string
  venuePic: string
  venueNotice: string
  enterpriseId: number
  enterpriseName: string
  venueDesc: string
  creatorName: string
  createTime: number
  updateTime: number
  categoryId: number
  categoryName: string
  venueStatus: number
}

export const getStadiumPagesApi = (params: ReqStadiumPages) => {
  return GET<{ total: number; data: ResStadiumPages[] }>(
    '/operation/venue/info/getVenuePage',
    params,
  )
}

export type ReqAddStadium = {
  projectId: number
  projectName: string
  venueName: string
  venueAddress: string
  venuePhone: string
  venueLink: string
  linkPhone: string
  venuePic: string
  venueNotice: string
  enterpriseId: number
  enterpriseName: string
  venueDesc: string
}
export const addStadiumApi = (params: ReqAddStadium) => {
  return POST<number>('/operation/venue/info/saveVenue', params, 'json', { __NO_SURVEY__: true })
}

export type ReqUpdateStadium = ReqAddStadium & {
  venueId: number
}
export const updateStadiumApi = (params: ReqUpdateStadium) => {
  return POST('/operation/venue/info/updateVenue', params, 'json', { __NO_SURVEY__: true })
}

export const deleteStadiumApi = (params: { venueId: number }) => {
  return GET('/operation/venue/info/deleteVenue', params)
}

/*-------------------------------场馆项目---------------------------------------*/
export type ReqStadiumCategory = {
  searchKey?: string
}
export type ResStadiumCategory = {
  categoryId: number
  /** 场馆项目类型,1 球类项目;2健身项目;3上水运动 */
  categoryType: number
  categoryName: string
  categoryDesc: string
  creatorName: string
  createTime: number
}
export const getStadiumCategoryApi = (params: ReqStadiumCategory) => {
  return GET<ResStadiumCategory[]>('/operation/venue/category/getCategory', params)
}

export type ReqAddStadiumCategory = {
  categoryType: number
  categoryName: string
  categoryDesc: string
}
export const addStadiumCategoryApi = (params: ReqAddStadiumCategory) => {
  return POST('/operation/venue/category/saveCategory', params)
}

export type ReqUpdateStadiumCategory = ReqAddStadiumCategory & {
  categoryId: string
}
export const updateStadiumCategoryApi = (params: ReqUpdateStadiumCategory) => {
  return POST('/operation/venue/category/updateCategory', params)
}

export const deleteStadiumCategoryApi = (params: { categoryId: number }) => {
  return GET('/operation/venue/category/del', params)
}

export type ReqSetStadiumCategory = {
  venueId: number
  categoryId: number
  categoryName: string
}
export const setStadiumCategoryApi = (params: ReqSetStadiumCategory) => {
  return POST('/operation/venue/info/setVenueCategory', params, 'json', { __NO_SURVEY__: true })
}
/*-------------------------------场地---------------------------------------*/
export type ReqStadiumAreaPages = PageType & {
  venueId: number
}
export type ResStadiumAreaPages = {
  areaId: number
  venueId: number
  areaName: string
  bookingLimit: number
  displayOrder: number
  /** 顺序重复加一，1 是;0否 */
  orderRepeat: number
  /** 启用/禁用，1启用;0禁用 */
  areaStatus: number
}
export const getStadiumAreaPagesApi = (params: ReqStadiumAreaPages) => {
  return GET<{ total: number; data: ResStadiumAreaPages[] }>(
    '/operation/venue/area/getAreaPage',
    params,
  )
}

export type ReqAddStadiumArea = {
  venueId: number
  areaName: string
  bookingLimit: number
  displayOrder: number
  orderRepeat: number
}
export const addStadiumAreaApi = (params: ReqAddStadiumArea) => {
  return POST('/operation/venue/area/saveArea', params)
}

export type ReqUpdateStadiumArea = ReqAddStadiumArea & {
  areaId: number
}
export const updateStadiumAreaApi = (params: ReqAddStadiumArea) => {
  return POST('/operation/venue/area/updateArea', params)
}

export const deleteStadiumAreaApi = (params: { areaId: number }) => {
  return GET('/operation/venue/area/deleteArea', params)
}

export const batchDeleteStadiumAreaApi = (params: { areaIds: number[] }) => {
  return GET('/operation/venue/area/batchDelArea', params)
}

export type ReqActiveStadiumArea = {
  areaIds: number[]
  areaStatus: number
}
export const activeStadiumAreaApi = (params: ReqActiveStadiumArea) => {
  return POST('/operation/venue/area/activeArea', params)
}

/*-------------------------------时段---------------------------------------*/
export type ReqStadiumTimeRangePages = PageType & {
  venueId: number
}
export type ResStadiumTimeRangePages = {
  timeId: number
  venueId: number
  timeStart: string
  timeEnd: string
  timeStatus: number
  creator: string
  modifier: string
  createTime: number
  updateTime: number
}
export const getStadiumTimeRangePagesApi = (params: ReqStadiumTimeRangePages) => {
  return GET<{ total: number; data: ResStadiumTimeRangePages[] }>(
    '/operation/venue/timeInterval/getTimePage',
    params,
  )
}

export type ReqAddStadiumTimeRange = {
  venueId: number
  timeStart: string
  timeEnd: string
}
export const addStadiumTimeRangeApi = (params: ReqAddStadiumTimeRange) => {
  return POST('/operation/venue/timeInterval/saveTime', params)
}

export type ReqUpdateStadiumTimeRange = ReqAddStadiumTimeRange & {
  timeId: number
}
export const updateStadiumTimeRangeApi = (params: ReqUpdateStadiumTimeRange) => {
  return POST('/operation/venue/timeInterval/updateTime', params)
}

export const deleteStadiumTimeRangeApi = (params: { timeId: number }) => {
  return GET('/operation/venue/timeInterval/deleteTime', params)
}

export const batchDeleteStadiumTimeRangeApi = (params: { timeIds: number[] }) => {
  return GET('/operation/venue/timeInterval/batchDelTime', params)
}

export type ReqActiveStadiumTimeRange = {
  timeIds: number[]
  /** 1启用;0禁用 */
  timeStatus: number
}
export const activeStadiumTimeRangeApi = (params: ReqActiveStadiumTimeRange) => {
  return POST('/operation/venue/timeInterval/activeTime', params)
}

/*-------------------------------价格方案---------------------------------------*/
export type ReqStadiumPriceSchemePages = PageType & {
  venueId: number
}
export type ResStadiumPriceSchemePages = {
  planId: number
  venueId: number
  planName: string
  planLevel: number
  planDesc: string
  creator: number
  modifier: number
  createTime: number
  updateTime: number
  planColor: string
}
export const getStadiumPriceSchemePagesApi = (params: ReqStadiumPriceSchemePages) => {
  return GET<{ total: number; data: ResStadiumPriceSchemePages[] }>(
    '/operation/venue/pricePlan/getPricePage',
    params,
  )
}

export type ReqStadiumAreaTimeRangeList = {
  venueId: number
  planId?: number
}
export type ResStadiumAreaTimeRangeList = {
  timeId: number
  timeInterval: string
  areaPrices: {
    areaId: number
    areaName: string
    price: number
  }[]
}
export const getStadiumAreaTimeRangeListApi = (params: ReqStadiumAreaTimeRangeList) => {
  return GET<ResStadiumAreaTimeRangeList[]>('/operation/venue/pricePlan/getTimeArea', params)
}

export type ReqAddStadiumPriceScheme = {
  venueId: number
  planName: string
  planLevel: number
  planDesc: string
  planColor: string
  timeAreas: {
    timeId: number
    areaPrices: {
      areaId: number
      price: string
    }[]
  }[]
}
export const addStadiumPriceSchemeApi = (params: ReqAddStadiumPriceScheme) => {
  return POST('/operation/venue/pricePlan/savePrice', params)
}

export type ReqUpdateStadiumPriceScheme = ReqAddStadiumPriceScheme & {
  planId: number
}
export const updateStadiumPriceSchemeApi = (params: ReqUpdateStadiumPriceScheme) => {
  return POST('/operation/venue/pricePlan/updatePrice', params)
}

export const deleteStadiumPriceSchemeApi = (params: { planId: number }) => {
  return GET('/operation/venue/pricePlan/deletePrice', params)
}

export const batchDeleteStadiumPriceSchemeApi = (params: { planIds: number[] }) => {
  return GET('/operation/venue/pricePlan/batchDelPrice', params)
}

export type ReqCopyStadiumPriceScheme = {
  planId: number
  /** 复制价格类型，1：百分比，2：价格减 */
  copyType: number
  pricePercentage: string
  priceReduce: string
}
export const copyStadiumPriceSchemeApi = (params: ReqCopyStadiumPriceScheme) => {
  return POST('/operation/venue/pricePlan/copyPlan', params)
}

export type ReqStadiumPriceCalendar = {
  venueId: number
  timeStart: string
  timeEnd: string
}
export type ResStadiumPriceCalendar = {
  id: number
  venueId: number
  planId: number
  planName: string
  dayTime: string
}
export const getStadiumPriceCalendarApi = (params: ReqStadiumPriceCalendar) => {
  return GET<ResStadiumPriceCalendar[]>('/operation/venue/calendar/getPricePlan', params)
}

export type ReqSetStadiumPriceCalendar = {
  venueId: number
  timePlans: {
    planId: number
    dayTime: string
  }[]
}
export const setStadiumPriceCalendarApi = (params: ReqSetStadiumPriceCalendar) => {
  return POST('/operation/venue/calendar/savePricePlan', params)
}

export type ResStadium = {
  venueId: number
  venueName: string
}
export const getStadiumListApi = (params: { projectId: number }) => {
  return GET<ResStadium[]>('/operation/venue/info/getVenueList', params)
}

export type ReqStadiumPriceSchemeList = {
  venueId: number
}
export type ResStadiumPriceSchemeList = {
  planId: number
  planName: string
  planColor: string
}
export const getStadiumPriceSchemeListApi = (params: ReqStadiumPriceSchemeList) => {
  return GET<ResStadiumPriceSchemeList[]>('/operation/venue/pricePlan/getPlans', params)
}

export type ResOrderStatistics = {
  totalNum: number
  totalAmount: number
  successNum: number
  successAmount: number
  pendingNum: number
  pendingAmount: number
  cancelNum: number
  cancelAmount: number
  refundNum: number
  refundAmount
}

export const getOrderStatisticsApi = () => {
  return GET<ResOrderStatistics>('/operation/venue/order/getStatistics')
}

export type ResOrderCategory = {
  categoryId: number
  categoryName: string
}
export const getOrderCategoryApi = () => {
  return GET<ResOrderCategory[]>('/operation/venue/order/getOrderCategory')
}

export type ReqOrderPage = PageType & {
  orderId?: string
  userMobile?: string
  startTime?: string
  endTime?: string
  categoryId?: number
}
export type ResOrderPage = {
  orderId: string
  projectName: string
  venueId: number
  venueName: string
  venuePic: string
  userMobile: string
  payType: number
  orderAmount: string
  cashAmount: string
  deductedAmount: string
  refundAmount: string
  transactionId: string
  refundReason: string
  refundApplyTime: string
  refundVoucher: string
  refundNumber: string
  payStatus: string
  orderTime: string
  createTime: string
  successTime: string
  approvalResult: string
  timesNum: number
}
export const getOrderPageApi = (params: ReqOrderPage) => {
  return GET<{ total: number; data: ResOrderPage[] }>('/operation/venue/order/getOrderPage', params)
}

export type ResOrderDetail = ResOrderPage & {
  timeAreas: {
    id: number
    orderId: string
    planId: number
    areaId: number
    areaName: string
    timeId: number
    timeInterval: string
    timePrice: string
  }[]
  remainingTime: number
  orderFlows: {
    flowName: string
    flowTime: number
    flowDesc: string
  }[]
}
export const getOrderDetailApi = (params: { orderId: string }) => {
  return GET<ResOrderDetail>('/operation/venue/order/getDetail', params)
}

export type ReqExportOrder = {
  orderId?: string
  userMobile?: string
  startTime?: string
  endTime?: string
  categoryId?: number
}
export const exportOrderExcelApi = (params: ReqExportOrder) => {
  return GET('/operation/venue/order/exportExcel', params, 'blob')
}

export type ReqRefundApproval = {
  orderId: string
  /** 审批状态 1：通过 2：拒绝 */
  approvalStatus: number
  approvalResult?: string
}
export const refundApprovalApi = (params: ReqRefundApproval) => {
  return POST('/operation/venue/order/refundApproval', params)
}

export type ReqActiveVenue = {
  venueId: number
  /** 启用/禁用，1启用;0禁用 */
  status: number
}
export const activeVenueApi = (params: ReqActiveVenue) => {
  return POST('/operation/venue/info/activeVenue', params)
}
