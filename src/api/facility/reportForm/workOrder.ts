import { GET } from '@/utils/request'
export type workOrderForm = {
  typeCode: string
  projectId?: number
  startTime?: string
  endTime?: string
}
export type workOrderChildRepairForm = PageType & {
  typeCode: string
  projectId?: number
  subType?: string
  startTime?: string
  endTime?: string
}
export type workOrderExport = {
  typeCode: string
  subTab: string
  projectId?: number
  startTime?: string
  endTime?: string
}
export type workOrderStaffExport = workOrderExport & {
  repairStaffId?: number
}
export type workOrderRepairExport = {
  typeCode: string
  projectId: number
  subTab: string
  subType?: string
  repairStaffId?: number
  startTime?: string
  endTime?: string
}

export type ResWorkOrderForm = {
  lsh: number
  projectId: number
  projectName: string
  workOrderTypeName: string
  totalNum: number
  finishedNum: number
  unFinishNum: number
  finishRate: string
}
export type ResStaffWorkOrderForm = {
  lsh: number
  projectId: number
  projectName: string
  workOrderTypeName: string
  repairStaffId: number
  repairStaffName: string
  totalNum: number
  finishedNum: number
  unFinishNum: number
  finishRate: string
}
export type ResRepairStaff = {
  id: number
  repairStaffId: number
  repairStaffName: string
}
/**获取维修人员列表 */
export const fetchRepairStaffListApi = () => {
  return GET<{ data: ResRepairStaff[] }>('/facility/workStaffReport/getRepairStaffList')
}
export type alarmStaff = {
  projectId?: number
}
export type ResAlarmStaff = {
  number: number
  userName: string
  userId: number
}
/**获取告警人员列表 */
export const fetchAlarmStaffListApi = (params?: alarmStaff) => {
  return GET<ResAlarmStaff[]>('/facility/alarmWorkOrder/queryAlarmWorkOrderPersonList', params)
}

/**查询维修工单报表 */
export const fetchWorkOrderReportApi = (params: workOrderForm) => {
  return GET<{ data: ResWorkOrderForm[] }>('/facility/workOrderReport/getWorkOrderList', params)
}
/**导出维修工单报表 */
export const fetchWorkOrderReportExportApi = (params: workOrderExport) => {
  return GET('/facility/workOrderReport/exportOrder', params, 'blob')
}
/**查询维修工单子表*/
export const fetchWorkOrderRepairChildApi = (params: workOrderChildRepairForm) => {
  return GET('/facility/workOrderReport/getSubRepairPage', params)
}
/**导出维修工单子表 */
export const fetchWorkOrderRepairChildExportApi = (params: workOrderRepairExport) => {
  return GET('/facility/workOrderReport/exportSubRepair', params, 'blob')
}
/**查询工单人员执行情况报表*/
export const fetchWorkStaffReportApi = (params: workOrderForm) => {
  return GET<{ data: ResStaffWorkOrderForm[] }>(
    '/facility/workStaffReport/getWorkStaffList',
    params,
  )
}
/**导出维修工单人员执行情况报表*/
export const fetchWorkStaffReportExportApi = (params: workOrderStaffExport) => {
  return GET('/facility/workStaffReport/exportWorkStaff', params, 'blob')
}
/**查询告警工单报表*/
export type workOrderAlarmForm = {
  projectId: number
  startTime: string
  endTime: string
}
export type ResWorkOrderAlarmForm = {
  number?: number
  projectId?: number
  projectName?: string
  totalNum?: number
  finishedNum?: number
  unFinishNum?: number
  finishRate?: string
  businessCode?: null
}
export const fetchWorkOrderAlarmApi = (params: workOrderAlarmForm) => {
  return GET<{ data: ResWorkOrderAlarmForm[] }>(
    '/facility/alarmWorkOrder/queryAlarmWorkOrderStatisticsVO',
    params,
  )
}
/**导出告警工单报表*/
export type workOrderAlarmFormExport = {
  projectId?: number
  startTime?: string
  endTime?: string
  excelName: string
}
export const fetchWorkOrderAlarmExportApi = (params: workOrderAlarmFormExport) => {
  return GET('/facility/alarmWorkOrder/exportAlarmWorkOrderStatisticsVO', params, 'blob')
}
/**查询告警工单子表*/
export type workOrderChildAlarmForm = PageType & {
  projectId: number
  startTime?: string
  endTime?: string
  orderType: number
}
export type ResworkOrderChildAlarmForm = {
  id: number
  workCode: string
  deviceAddress: string
  alarmTime: string
  alarmLevel: string
  alarmPropertyName: string
  content: string
  businessCode: string
  businessName: string
  deviceName: string
  userName: string
}
export const fetchWorkOrderAlarmChildApi = (params: workOrderChildAlarmForm) => {
  return GET<{ data: ResworkOrderChildAlarmForm[] }>('/facility/alarmWorkOrder/childTable', params)
}
/**导出告警工单子表 */
export type workOrderChildAlarmFormExport = {
  projectId: number
  startTime: string
  endTime: string
  orderType: string
  excelName: string
}
export const fetchWorkOrderAlarmChildExportApi = (params: workOrderChildAlarmFormExport) => {
  return GET('/facility/alarmWorkOrder/exportChildTable', params, 'blob')
}
/**告警工单人员执行情况统计 */
export type workOrderAlarmStaffForm = {
  projectId?: number
  startTime?: string
  endTime?: string
}
export type ResworkOrderAlarmStaffForm = {
  number: number
  projectId: number
  projectName: string
  userName: string
  userId: number
  totalNum: number
  finishedNum: number
  unFinishNum: number
  finishRate: string
}
export const fetchWorkOrderAlarmStaffApi = (params: workOrderAlarmStaffForm) => {
  return GET<ResworkOrderAlarmStaffForm[]>(
    '/facility/alarmWorkOrder/queryAlarmWorkOrderPersonStatisticsVO',
    params,
  )
}
/**导出告警工单人员执行情况统计 */
export type workOrderAlarmStaffFormExport = {
  projectId?: number
  startTime?: string
  endTime?: string
  excelName: string
}
export const fetchWorkOrderAlarmStaffExportApi = (params: workOrderAlarmStaffFormExport) => {
  return GET('/facility/alarmWorkOrder/exportAlarmWorkOrderPersonStatisticsVO', params, 'blob')
}
/**告警工单人员执行情况子表 */
export type workOrderAlarmStaffChildForm = PageType & {
  projectId: number
  startTime?: string
  endTime?: string
  orderType: number
  userId: number
}
export type ResWorkOrderAlarmStaffChildForm = {
  id: number
  workCode: string
  deviceAddress: string
  alarmTime: string
  alarmLevel: string
  alarmPropertyName: string
  content: string
  businessCode: string
  businessName: string
  deviceName: string
  userName: string
}
export const fetchWorkOrderAlarmStaffChildFormApi = (params: workOrderAlarmStaffChildForm) => {
  return GET<{ data: ResWorkOrderAlarmStaffChildForm[] }>(
    '/facility/alarmWorkOrder/personChildTable',
    params,
  )
}
/**导出告警工单人员执行情况子表 */
export type workOrderAlarmStaffChildFormExport = {
  projectId: number
  startTime?: string
  endTime?: string
  orderType: number
  userId: number
  excelName: string
}
export const fetchWorkOrderAlarmStaffChildFormExportApi = (
  params: workOrderAlarmStaffChildFormExport,
) => {
  return GET('/facility/alarmWorkOrder/exportPersonChildTable', params, 'blob')
}
