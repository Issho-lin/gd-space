import { GET } from '@/utils/request'

export type ReqDeviceStatistic = {
  projectId: number | string
}

export type ResDeviceStatistic = {
  /** 设备总数 */
  total: number
  /** 未激活数 */
  notActive: number
  /** 设备运行数 */
  onLine: number
  /** 离线数 */
  offLine: number
  /** 告警总数 */
  alarmCount: number
}

/** 设备统计 */
export const getDeviceStatisticApi = (params: ReqDeviceStatistic) => {
  return GET<ResDeviceStatistic>('/platform/device/deviceStatistic', params)
}

export type ReqWorkOrderCount = {
  projectId: number | string
}

export type ResWorkOrderCount = {
  /** 工单总数 */
  totalCount: number
  /** 已完成工单数 */
  completedCount: number
  /** 未完成工单数 */
  unfinishedCount: number
  /** 已关闭工单数 */
  closeCount: number
}

/** 工单统计 */
export const getWorkOrderCountApi = (params: ReqWorkOrderCount) => {
  return GET<ResWorkOrderCount>('/facility/workOrderPool/workOrderSum', params)
}

export type ReqRepairCount = {
  projectId: number | string
}

export type ResRepairCount = {
  /** 维修工单数量 */
  repairWorkOrderCount: number
  /** 已完成维修工单数 */
  repairCompleteCount: number
  /** 未完成维修工单数 */
  repairUnFinishedCount: string
}

/** 维修工单统计 */
export const getRepairCountApi = (params: ReqRepairCount) => {
  return GET<ResRepairCount>('/facility/workOrderPool/repairCount', params)
}

export type ReqInspectionCount = {
  projectId: number | string
}

export type ResInspectionCount = {
  /** 巡检工单数量 */
  inspectionWorkOrderCount: number
  /** 已完成巡检工单数 */
  inspectionCompleteCount: number
  /** 未完成巡检工单数 */
  inspectionUnFinishedCount: string
}

/** 巡检工单统计 */
export const getInspectionCountApi = (params: ReqInspectionCount) => {
  return GET<ResInspectionCount>('/facility/workOrderPool/inspectionCount', params)
}

export type ReqTimeFlowDay = {
  projectId: number | string
}

export type DayFlow = {
  /** 小时 */
  xpos: string
  /** 数量 */
  flow: number
}

export type ResTimeFlowDay = {
  /** 每小时流量数据 */
  dayFlow: DayFlow[]
}

/** 门禁流量统计 */
export const getTimeFlowDayApi = (params: ReqTimeFlowDay) => {
  return GET<ResTimeFlowDay>('/platform/accessOverview/timeFlowDay', params)
}

export type ReqTrafficFlowCount = {
  projectId: number | string
  type: number
}

export type FlowData = {
  /** 横坐标 */
  xpos: string
  /** 纵坐标 */
  flow: number
}

export type ResTrafficFlowCount = {
  /** 出口流量 */
  inFlow: FlowData[]
  /** 入口流量 */
  outFlow: FlowData[]
}

/** 车行流量统计 */
export const getTrafficFlowCountApi = (params: ReqTrafficFlowCount) => {
  return GET<ResTrafficFlowCount>('/platform/parkingOverview/trafficFlowCount', params)
}

export type ReqInspectionTaskCount = {
  /** 项目ID */
  projectId: number | string
  /** 时间类型：2-近7天；3-近30天；4-近1年 */
  timeType: number
  /** 业务类型：1-巡检；2-保养 */
  bussType: number
}

export type ResInspectionTaskCount = {
  /** 已完成 */
  completeCount: number
  /** 未完成(期限内) */
  uncompletedCount: number
  /** 逾期未完成 */
  overCompletedCount: string
  /** 扩展信息 */
  ext: null
  /** 状态码 */
  code: number
}

/** 巡检/保养统计 */
export const getInspectionTaskCountApi = (params: ReqInspectionTaskCount) => {
  return GET<ResInspectionTaskCount>('/facility/inspectionTask/inspectionCount', params)
}
