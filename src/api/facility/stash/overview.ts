import { POST } from '@/utils/request'

export type ReqStashOverview = {
  projectIds?: number[]
  storehouseIds?: number[]
}

export type ResStagnantPeriodMaterial = {
  dueTime: string
  materialCode: string
  materialId: number
  materialName: string
  projectId: number
  projectName: string
  stockQty: number
  storehouseId: number
  storehouseName: string
}

/** 呆滞品统计 */
export const getStagnantPeriodMaterialApi = (params: ReqStashOverview) => {
  return POST<ResStagnantPeriodMaterial[]>(
    '/facility/inOutBoundMaterial/countStagnantPeriodMaterialList',
    params,
    'json',
    { __NO_SURVEY__: true },
  )
}

export type ResStashWarning = {
  lowerValue: number
  projectId: number
  projectName: string
  storehouseId: number
  storehouseName: string
  upperValue: number
}

/** 库存预警统计 */
export const getStashWarningApi = (params: ReqStashOverview) => {
  return POST<ResStashWarning[]>(
    '/facility/storehouse/storehouseStockInfo/stockWarning',
    params,
    'json',
    { __NO_SURVEY__: true },
  )
}

export type ReqInOutBoundTrend = ReqStashOverview & {
  startTime: string
  endTime: string
}
export type ResInOutBoundTrend = {
  dayTime: string
  inBoundQty: number
  outBoundQty: number
}
/** 出入库趋势统计 */
export const getInOutBoundTrendApi = (params: ReqInOutBoundTrend) => {
  return POST<ResInOutBoundTrend[]>(
    '/facility/inOutBoundMaterial/countInOutBoundTrend',
    params,
    'json',
    { __NO_SURVEY__: true },
  )
}

export type ResDueMaterial = {
  projectName: string
  storehouseName: string
  residueQty: string
}

/** 到期物料统计 */
export const getDueMaterialApi = (params: ReqStashOverview) => {
  return POST<ResDueMaterial[]>(
    '/facility/inOutBoundMaterial/statisticsExpireMaterial',
    params,
    'json',
    { __NO_SURVEY__: true },
  )
}

export type ResStashBasicStatistics = {
  /** 库存总数 */
  stockQty: string
  /** 物料种类 */
  classificationQty: number
  /** 易耗品数量 */
  consumablesQty: string
  /** 非易耗品数量 */
  nonConsumablesQty: string
}
/** 库存总数、物料种类、易耗品、非易耗品统计 */
export const getStashBasicStatisticsApi = (params: ReqStashOverview) => {
  return POST<ResStashBasicStatistics>(
    '/facility/storehouse/storehouseStockInfo/basicStatistics',
    params,
    'json',
    { __NO_SURVEY__: true },
  )
}

export type ResStorehouseList = {
  id: number
  storehouseName: string
  storehouseCode: string
}
/** 根据所选项目查询仓库列表 */
export const getStorehouseListByProjectIdsApi = (params: { projectIds: number[] }) => {
  return POST<ResStorehouseList[]>('/facility/storehouse/listBySelectProjectIds', params, 'json', {
    __NO_SURVEY__: true,
  })
}
