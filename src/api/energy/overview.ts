import { POST } from '@/utils/request'
import type { ResEnergyExceptionList } from './exception'

export type ReqStatistics = {
  projectId: number
  subItemId?: number
  startTime: string
  endTime: string
}

export type ResStatistics = {
  totalEnergy: string
  quotaEnergy: string
  energyProgress: string
  loss: string
  lossYoy: string
  lossMom: string
  squareMeter: string
  squareMeterYoy: string
  squareMeterMom: string
  coal: string
  coalYoy: string
  coalMom: string
  carbon: string
  carbonYoy: string
  carbonMom: string
  dayEnergy: string
  monthEnergy: string
  yearEnergy: string
}

export const getStatisticsApi = (params: ReqStatistics) => {
  return POST<ResStatistics>('/platform/energy/overview/statistics', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ReqMonitorDay = {
  projectId: number
  subItemId?: number
  queryTime: string
}
export type ResMonitorDay = {
  planTime: string
  planName: string
  /** 日期类型（0-工作日、1-周末、2-节假日） */
  dateType: number
  dayTime: string
  planEnergy: string
  actualEnergy: string
  deviationEnergy: string
  /** 定额偏差 0 正常范围，1定额偏差，2严重偏差 */
  deviationHeight: number
  basicUnit: string
  progress: string
  quotaPlanId: number
  hours: {
    hourTime: string
    timeRange: string
    planEnergy: string
    actualEnergy: string
    deviationEnergy: string
    deviationRatio: string
    /** 偏差高低  1 高, 0 平，-1 低 */
    deviationHeight: number
  }[]
}
export const getMonitorDayApi = (params: ReqMonitorDay) => {
  return POST<ResMonitorDay[]>('/platform/energy/overview/getMonitorDay', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ResMonitorMonth = {
  month: number
  actualEnergy: string
  days: {
    dayTime: string
    planEnergy: string
    actualEnergy: string
    deviationEnergy: string
    /** 定额偏差 0 正常范围，1定额偏差，2严重偏差 */
    deviationHeight: number
    basicUnit: string
  }
}
export const getMonitorMonthApi = (params: ReqMonitorDay) => {
  return POST<ResMonitorMonth[]>('/platform/energy/overview/getMonitorMonth', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ReqMonitorLine = {
  projectId: number
  subItemId?: number
  startTime: string
  endTime: string
  /** 时间类型 1全天 2全月 3全年 */
  timeType: number
}
export type ResMonitorLine = {
  dayTime: string
  planEnergy: string
  actualEnergy: string
  deviationEnergy: string
}
export const getMonitorLineApi = (params: ReqMonitorLine) => {
  return POST<ResMonitorLine[]>('/platform/energy/overview/getMonitorLine', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ReqEnergyRank = {
  projectId: number
  subItemId?: number
  startTime: string
  endTime: string
}
export type ResEnergyRank = {
  subItemName: string
  subItemTypeName: string
  actualEnergy: string
}
export const getEnergyRankApi = (params: ReqEnergyRank) => {
  return POST<ResEnergyRank[]>('/platform/energy/overview/getEnergyRank', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ReqEnergyLoss = {
  projectId: number
  subItemId?: number
  startTime: string
  endTime: string
}
export type ResEnergyLoss = {
  subItemName: string
  subItemTypeName: string
  actualEnergy: string
  subItemId: string
  lossRate: string
  lossValue: string
  childSubItemName: string
}
export const getEnergyLossApi = (params: ReqEnergyLoss) => {
  return POST<ResEnergyLoss[]>('/platform/energy/overview/getEnergyLoss', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ReqEnergyLossView = {
  projectId: number
  subItemId?: number
  startTime: string
  endTime: string
}
export type fieldVOList = {
  id: number
  modelSubitemId: number
  fieldCode: string
  fieldValue: string
  fieldValueUrl?: string
}
export type equipmentVOList = {
  id: number
  modelSubitemId: number
  deviceId: string
  deviceName: string
  deviceCode: string
  readParameter: number
  calculationMethod: string //addition:加，subtraction：减
  calculateProportion: string
}
export type ResEnergyLossView = {
  id: number
  modelId: number
  lossRate: string
  lossValue: number
  energyConsumption: number
  modelColor: string
  energyTypeId: number
  subItemName: string
  subTypeCode: string
  statisticType: number
  expression: string
  level: number
  parentId: number
  creator: number
  createTime: number
  modifier: number
  updateTime: number
  hasChild: boolean
  basicUnit: string
  fieldVOList: fieldVOList[]
  equipmentVOList: equipmentVOList[]
  children: ResEnergyLossView[]
}
export const getEnergyLossViewApi = (params: ReqEnergyLossView) => {
  return POST<ResEnergyLossView>('/platform/energy/overview/getEnergyLossView', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ReqEnergyFlowChart = {
  projectId: number
  subItemId?: number
  startTime: string
  endTime: string
}
export type ResEnergyFlowChart = {
  energyConsumption: string
  subItemName: string
  basicUnit: string
  firstRate: string
  hasChild: boolean
  children: ResEnergyFlowChart[]
  level: number
  index: number
  modelColor: string
  parentName: string
  parentValue: string
}
export const getEnergyFlowChartApi = (params: ReqEnergyFlowChart) => {
  return POST<ResEnergyFlowChart>('/platform/energy/overview/getEnergyFlowChart', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ReqEnergyAnomaly = {
  projectId: number
  subItemId?: number
  startTime: string
  endTime: string
}
export type ResEnergyAnomaly = ResEnergyExceptionList
export const getEnergyAnomalyApi = (params: ReqEnergyAnomaly) => {
  return POST<ResEnergyAnomaly[]>('/platform/energy/overview/getEnergyAnomaly', params, 'json', {
    __NO_SURVEY__: true,
  })
}
