import { GET, POST } from '@/utils/request'

// 对比分析
export type ReqCompareAnalysisModelListParams = {
  projectId: number
  energyTypeId?: number
  isTop?: number
  isInit: boolean
  modelStatus: number
  size?: number
}
//查询模型对比分析模型列表
export const fetchCompareAnalysisModelListApi = (params: ReqCompareAnalysisModelListParams) => {
  return GET('/platform/energy/model/queryCompareAnalysisModelList', params)
}

export type modelCompareAnalysisParams = {
  modelIdOne: number
  modelIdTwo?: number
  modelIdThree?: number
  modelIdFour?: number
  modelIdFive?: number

  timePeriod: string
  timeType: number
}
//模型对比分析
export const modelCompareAnalysis = (params: modelCompareAnalysisParams) => {
  return POST('/platform/energy/compareAnalysis/modelCompareAnalysis', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type subItemCompareAnalysisParams = {
  subItemIdOne: number
  subItemIdTwo?: number
  subItemIdThree?: number
  subItemIdFour?: number
  subItemIdFive?: number

  subItemNameOne: string
  subItemNameTwo?: string
  subItemNameThree?: string
  subItemNameFour?: string
  subItemNameFive?: string

  timePeriod: string
  timeType: number
}
//分项对比分析
export const subItemCompareAnalysis = (params: subItemCompareAnalysisParams) => {
  return POST('/platform/energy/compareAnalysis/subItemCompareAnalysis', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type timeCompareAnalysisParams = {
  timePeriodOne: string
  timePeriodTwo?: string
  timePeriodThree?: string
  timePeriodFour?: string
  timePeriodFive?: string

  subItemId?: number

  timePeriod: string
  timeType: number
}
//时间段对比分析
export const timeCompareAnalysis = (params: timeCompareAnalysisParams) => {
  return POST('/platform/energy/compareAnalysis/timeCompareAnalysis', params, 'json', {
    __NO_SURVEY__: true,
  })
}
