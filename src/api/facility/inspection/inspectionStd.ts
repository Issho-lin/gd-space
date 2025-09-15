import { GET, POST } from '@/utils/request'
/** 巡检项 空间、设备 */
// 分页查询巡检项
export type ReqInspectionItemPage = PageType & {
  inspectionItemsType: 1 | 2
  inspectionObjectId: number
  stdName: string
}
export type ResInspectionItemPage = {
  id: number
  stdName: number
  inspectionObjectId: number
  inspectionObjectName: string
  inspectionTypeId: number
  inspectionTypeName: string
  isOnline: 1 | 2
  isOnlineName: string
  inputType: 1 | 2 | 3 | 4
  inputTypeName: string
  params: string
}
export const fetchInspectionItemPagesApi = (params: ReqInspectionItemPage) => {
  return GET<{ total: number; data: ResInspectionItemPage[] }>(
    '/facility/inspectionItemsStd/page',
    params,
  )
}
// 删除巡检项
export const deleteInspectionItemApi = (params: { id: number }) => {
  return GET('/facility/inspectionItemsStd/delete', params)
}
// 保存巡检项
export type ResSaveInspectionItem = {
  projectId: number
  projectName: number
  inspectionObjectId: number
  inspectionObjectName: string
  inspectionTypeId: number
  inspectionTypeName: string
  stdName: string
  isOnline: 1 | 2
  inspectionItemsType: 1 | 2
  id?: number
  inputType?: 1 | 2 | 3 | 4
  valueMin?: number
  valueMax?: number
  judgeOption?: string
  judgeNormal?: string
}
export const createOrUpdateInspectionItemApi = (params: ResSaveInspectionItem) => {
  return POST('/facility/inspectionItemsStd/save', params)
}
/** 巡检标准 空间、设备 */
// 分页查询巡检标准
export type ReqInspectionStdPages = PageType & {
  inspType: 1 | 2
  categoryId?: number
  id?: number
  projectId?: number
  stdDetail: string
}
export type ResInspectionStdPages = {
  categoryId: number
  categoryName: string
  id: number
  images: string
  inspType: 1 | 2
  projectId: number
  projectName: string
  stdDetail: string
  imagePath: string
}
export const fetchInspectionStdPagesApi = (params: ReqInspectionStdPages) => {
  return GET<{ total: number; data: ResInspectionStdPages[] }>(
    '/facility/inspection/inspectionStandardInfo/page',
    params,
  )
}
// 删除巡检标准
export const deleteInspectionStdApi = (params: { id: number }) => {
  return POST('/facility/inspection/inspectionStandardInfo/delete', params)
}
// 新增巡检标准
export type ReqCreateInspectionStd = {
  categoryId: number
  categoryName: string
  images: string
  inspType: 1 | 2
  projectId: number
  projectName: string
  stdDetail: string
}
export const createInspectionStdApi = (params: ReqCreateInspectionStd) => {
  return POST('/facility/inspection/inspectionStandardInfo/save', params)
}
// 修改巡检标准
export type ReqUpdateInspectionStd = { id: number; images: string; stdDetail: string }
export const updateInspectionStdApi = (params: ReqUpdateInspectionStd) => {
  return POST('/facility/inspection/inspectionStandardInfo/update', params)
}
/**设备检查标准 查询 */
export type ResQueryInspectionStd = {
  categoryId: number
  categoryName: string
  id: number
  images: string
  inspType: 1 | 2
  projectId: number
  projectName: string
  stdDetail: string
  imagePath: string
  classificationList: {
    id: number
    code: string
    children: ResQueryInspectionStd['classificationList']
  }[]
}
export const queryInspectionStdApi = (id: number) => {
  return GET<ResQueryInspectionStd>(`/facility/inspection/inspectionStandardInfo/${id}`)
}
/**设备检查标准 图片上传 */
export const imagesUploadUrl = '/facility/asset/assetDeviceLedger/upload'

/** 巡检标准 日志 */
//分页查询巡检项操作日志
export type ReqInspectionRecordPage = PageType
export type updateContentType = { fieldName: string; beforeValue: string; afterValue: string }
export type ResInspectionRecordList = {
  id: number
  createTime: string
  creatorName: string
  operationPage: string
  operationType: 'add' | 'modify' | 'delete'
  operationName: string
  updateContentJson: updateContentType[]
  afterImages?: string[]
  beforeImages?: string[]
}
export const fetchInspectionRecordPagesApi = (params: ReqInspectionRecordPage) => {
  return GET<{ total: number; data: ResInspectionRecordList[] }>(
    '/facility/fieldModifyRecord/inspectionStandardPage',
    params,
  )
}
