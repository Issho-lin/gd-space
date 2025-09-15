import { GET, POST } from '@/utils/request'
export type InspectionPlanPageParams = PageType & {
  planName?: string
  planStatus?: 0 | 1 | 2
}
export type StdItemListType = {
  id: number
  planId: number
  pointId: number
  stdItemId: number
}
export type ResInspectionPlanPage = {
  id: number
  planName: string
  status: 0 | 1
  executeCycle: 1 | 2
  expectWorkingHours: number
  inspectionPathId: number
  isAlways: 0 | 1
  planCode: string
  planStatus: 0 | 1 | 2
  planType: 1 | 2
  projectId: number
  projectName: string
  stdItemTypeId: number
  stdItemList: StdItemListType[]
}
/** 分页查询 */
export const fetchInspectionPlanPagesApi = (params: InspectionPlanPageParams) => {
  return GET<{ total: number; data: ResInspectionPlanPage[] }>(
    '/facility/inspection/inspectionPlan/page',
    params,
  )
}
export const queryInspectionPlanPagesApi = (params: { id: number }) => {
  return GET<ResInspectionPlanPage>(`/facility/inspection/inspectionPlan/${params.id}`)
}
export const switchInspectionPlanPagesApi = (params: { id: number; status: 0 | 1 }) => {
  return GET('/facility/inspection/inspectionPlan/enableStatus', params)
}
export type ReqCreatePlan = {
  endDate: string
  endTime: string
  executeCycle: 1 | 2
  expectWorkingHours: number
  inspectionPathId: number
  isAlways: 0 | 1
  planCode: string
  planName: string
  planType: 1 | 2
  projectId: number
  projectName: string
  startDate: string
  startTime: string
  stdItemTypeId: number
  stdItemList: { pointId: number; stdItemId: number }
}
export const createInspectionPlanPagesApi = (params: ReqCreatePlan) => {
  return POST('/facility/inspection/inspectionPlan/save', params)
}
export type ReqUpdatePlan = {
  id: number
  endDate: string
  endTime: string
  executeCycle: 1 | 2
  expectWorkingHours: number
  inspectionPathId: number
  isAlways: 0 | 1
  planCode: string
  planName: string
  planType: 1 | 2
  projectId: number
  projectName: string
  startDate: string
  startTime: string
  stdItemTypeId: number
  stdItemList: { pointId: number; stdItemId: number }
}
export const updateInspectionPlanPagesApi = (params: ReqUpdatePlan) => {
  return POST('/facility/inspection/inspectionPlan/update', params)
}
export const deleteInspectionPlanPagesApi = (params: { id: number }) => {
  return POST('/facility/inspection/inspectionPlan/delete', params)
}
export const generateInspectionPlanTaskApi = (id: number) => {
  return GET(`/facility/inspection/inspectionPlan/generateInspectionTask/${id}`)
}
