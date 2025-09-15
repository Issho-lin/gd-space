import { GET } from '@/utils/request'
export type WorkOrderFilter = {
  searchValue?: string
  projectId?: number
}
export type WorkOrderPage = PageType & WorkOrderFilter

export type ResWorkOrderPage = {
  id: number
  businessCode: string
  currentHandler: string
  useNum: string
  workCode: string
  finishTime: string
}
/** 工单消耗明细查询 */
export const fetchWorkOrderUsageApi = (params: WorkOrderPage) => {
  return GET<{ total: number; data: ResWorkOrderPage[] }>(
    '/facility/workOrderPool/materialUsageRecordList',
    params,
  )
}
/** 工单消耗明细导出 */
export const exportWorkOrderUsageApi = (params: WorkOrderFilter) => {
  return GET('/facility/workOrderPool/materialUsageRecordeExport', params, 'blob')
}
