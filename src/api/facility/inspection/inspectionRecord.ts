import { GET, POST } from '@/utils/request'

export type ReqInspectionRecordPage = PageType & {}

export type ResInspectionRecordPage = {}
/** 巡检记录分页查询 */
export const fetchInspectionRecordPagesApi = (params: ReqInspectionRecordPage) => {
  return GET<{ total: number; data: ResInspectionRecordPage[] }>('', params)
}
export type ReqCoseInspectionRecordPage = {}

/** 关闭巡检记录 */
export const fetchCloseInspectionRecordApi = (params: ReqCoseInspectionRecordPage) => {
  return POST('', params)
}

export type ReqInspectionRecordList = {}

export type ResInspectionRecordList = {}
/** 巡检点列表查询 */
export const fetchInspectionRecordListsApi = (params: ReqInspectionRecordList) => {
  return GET<ResInspectionRecordList[]>('', params)
}
export type ReqInspectionRecordReport = {}

export type ResInspectionRecordReport = {}
/** 巡检报告查询 */
export const fetchInspectionRecordReportApi = (params: ReqInspectionRecordReport) => {
  return GET<ResInspectionRecordReport[]>('', params)
}
