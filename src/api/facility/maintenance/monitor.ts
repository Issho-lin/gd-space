import { GET, POST } from '@/utils/request'

//----------------
/** 保养记录统计 */
export type ResMaintenanceMonitorStatistics = {
  allNum: number
  notStartedNum: number
  progressNum: number
  finishedNum: number
  expirationNum: number
  closedNum: number
}
export const queryMaintenanceMonitorStatisticsApi = (params: { bussType: 1 | 2 }) => {
  return GET<ResMaintenanceMonitorStatistics>('/facility/inspectionTask/getStatistics', params)
}
export type ReqMaintenanceMonitorPage = PageType & { bussType: 1 | 2 }

export type ResMaintenanceMonitorPage = {
  id: number
  taskCode: string
  planId: number
  projectId: number
  projectName: string
  planName: string
  startDate: string
  endDate: string
  startTime: string
  endTime: string
  taskStatus: 0 | 1 | 2 | 3 | 4 | 5
  taskCurrentHandler: number
  taskCurrentHandlerName: string
  assetClassificationId: number
  assetClassificationName: string
  bussType: 1 | 2
  completionRate: string
}
/** 保养任务分页查询 */
export const fetchMaintenanceMonitorPagesApi = (params: ReqMaintenanceMonitorPage) => {
  return GET<{ total: number; records: ResMaintenanceMonitorPage[] }>(
    '/facility/inspectionTask/getPage',
    params,
  )
}
export type ReqMaintenanceMonitorClose = {
  taskId: number
  operatorType: number
  closeType: number
  closeTypeName: string
  closeReason: string
  bussType: 1 | 2
}
/** 发起关闭任务的申请 */
export const closeMaintenanceMonitorTaskApi = (params: ReqMaintenanceMonitorClose) => {
  return POST('/facility/inspectionTask/handleTask', params)
}
/** 查看任务详情 */
export type ResMaintenanceMonitorrDetail = {
  taskId: number
  subTaskId: number
  stdDetail: string
  images: string
  exceptionRecord: string
  isRepairWorkOrder: 0 | 1
  repairWorkOrderId: number
  stdItemList: any[]
  itemsStdList: any[]
  stdItem: string
  completeDesc: string
  filePath: string
}
export const queryMaintenanceMonitorDetailApi = (params: { id: number; bussType: number }) => {
  return GET<ResMaintenanceMonitorrDetail>('/facility/inspectionTask/getDetails', params)
}
/** 查看子任务列表 */
export type ReqMaintenanceMonitorrTaskPages = { inspectionTaskId: number }
export type ResMaintenanceMonitorrTaskPages = {
  id: number
  inspectionTaskId: number
  objectId: number
  objectName: string
  objectType: number
  subtaskStatus: number
  taskCurrentHandler: number
  taskCurrentHandlerName: string
  handleTime: string
  assetClassificationId: number
  assetClassificationName: string
  objectCode: string
}
export const queryMaintenanceMonitorTaskPagesApi = (params: ReqMaintenanceMonitorrTaskPages) => {
  return GET<ResMaintenanceMonitorrTaskPages[]>('/facility/inspectionSubtask/getSubList', params)
}
