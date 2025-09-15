import { GET } from '@/utils/request'
export type MaterialFilter = {
  searchKey?: string
  inStorehouseId?: number
  outStorehouseId?: number
  startTime?: string
  endTime?: string
}
export type MaterialPage = PageType & MaterialFilter & { inOutBoundTypeKey?: string }
// 物料交易查询
export const fetchMaterialTranscationPagesApi = (params: MaterialPage) => {
  return GET('/facility/storehouse/inOutBoundRecord/queryMaterialTransaction', params)
}
// 物料交易导出
export const fetchMaterialTranscationexportApi = (params: MaterialFilter) => {
  return GET('/facility/storehouse/inOutBoundRecord/exportMaterialTransaction', params, 'blob')
}
