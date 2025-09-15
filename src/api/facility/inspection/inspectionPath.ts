import { GET, POST } from '@/utils/request'
export type PathPoints = {
  id: number
  orderNum: number
  pointId: number
  pointName: string
  pointCode: string
  classificationId: number
  pointType: 1 | 2
  userId: number
  pathId: number
}
export type PathVisibleRanges = {
  employeeCode: string
  employeeId: number
  employeeName: string
  id: number
  inspectionPathId: number
  mgrDimension: 1 | 2
  postId: number
  postName: string
  userId: number
  pathId: number
}
export type ReqInspectionPathPageParams = PageType & {
  pathName?: string
  status?: 0 | 1
}
export type ResInspectionPathPage = {
  id: number
  pathName: string
  statement: string
  status: 0 | 1
  inspectionPathPointNum: number
  inspectionPlanNum: number
  visibleRange: 1 | 2
}
/** 分页查询 */
export const fetchInspectionPathPagesApi = (params: ReqInspectionPathPageParams) => {
  return GET<{
    total: number
    data: ResInspectionPathPage[]
  }>('/facility/inspection/path/page', params)
}
export type ReqAddType = {
  id?: number
  status?: 0 | 1
  pathName?: string
  statement?: string
  visibleRange: 1 | 2
  inspectionPathPoints?: PathPoints[]
  inspectionPathVisibleRanges: PathVisibleRanges[]
}
/** 添加或修改 */
export const addInspectionPathApi = (params: ReqAddType) => {
  return POST('/facility/inspection/path/saveOrUpdate', params)
}
export type ResQueryInspectionPath = {
  id: number
  pathName: string
  statement: string
  status: 0 | 1
  visibleRange: 1 | 2
  inspectionPathPoints: PathPoints[]
  inspectionPathVisibleRanges: PathVisibleRanges[]
}
/** 查看详情 */
export const queryInspectionPathApi = (params: { id: number }) => {
  return GET<ResQueryInspectionPath>('/facility/inspection/path/queryBaseInfo', params)
}
/** 修改启用状态 */
export const changeInspectionPathApi = (params: { id: number; status: number }) => {
  return GET('/facility/inspection/path/updateStatus', params)
}
/** 删除 */
export const deleteInspectionPathApi = (params: { id: number }) => {
  return GET('/facility/inspection/path/delete', params)
}
export type ResInspectionPathList = {
  id: number
  pathName: string
}
export const queryInspectionPathListApi = () => {
  return GET<ResInspectionPathList[]>('/facility/inspection/path/findAll')
}
export type ResInspectionItemStdList = {
  id: number
  stdName: string
}
export const queryInspectionItemsStdListApi = (params: { itemType: 1 | 2; objectId: number }) => {
  return GET<ResInspectionItemStdList[]>('/facility/inspectionItemsStd/queryItemByType', params)
}
export type PointsType = {
  id: number
  pointId: number
  pointName: string
  pointType: number
  itemsStdList: { stdName: string; id: number }[]
}
export type ResInspectionPathDetail = {
  id: number
  pathName: string
  inspectionPathPoints: PointsType[]
}

export const queryInspectionPathDetailApi = (params: { id: number; detail?: 0 | 1 }) => {
  return GET<ResInspectionPathDetail>('/facility/inspection/path/queryPathAndItem', params)
}
