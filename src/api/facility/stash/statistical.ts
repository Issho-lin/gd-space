import { GET } from '@/utils/request'
export type MaterialFilter = {
  endTime?: string
  operationType: number
  projectId?: number
  searchKey?: string
  startTime?: string
  inOutBoundType?: number
}
export type InOutBoundPage = PageType & MaterialFilter
/** 分页查询 */
export const fetchInOutBoundPagesApi = (params: InOutBoundPage) => {
  return GET('/facility/inOutBoundMaterial/page', params)
}
// 导出
export const exportStatisicalApi = (params: MaterialFilter) => {
  return GET('/facility/inOutBoundMaterial/exportExcel', params, 'blob')
}
