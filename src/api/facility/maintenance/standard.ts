import { GET, POST, POSTENCODED } from '@/utils/request'

export type ReqMaintenanceStdPages = PageType & {
  assetClassificationId?: number
  content?: string
}
export type ResMaintenanceStdPages = {
  id: number
  projectId: number
  projectName: string
  assetClassificationId: number
  assetClassification: string
  assetClassificationName: string
  content: string
  images: string
  imagePath: string
}
/**分页查询保养标准 */
export const fetchMaintenanceStdPagesApi = (params: ReqMaintenanceStdPages) => {
  return GET<{ total: number; data: ResMaintenanceStdPages[] }>(
    '/facility/maintenance/std/queryByPage',
    params,
  )
}
/**删除保养标准 */
export const deleteMaintenanceStdApi = (params: { id: number }) => {
  return POSTENCODED('/facility/maintenance/std/delete', params)
}
export type ReqCreateMaintenanceStd = {
  id: number
  projectId: number
  assetClassificationId: number
  content: string
  images: string
  assetClassification: string
}
/**保存保养标准 */
export const createOrUpdateMaintenanceStdApi = (params: ReqCreateMaintenanceStd) => {
  return POST('/facility/maintenance/std/save', params)
}
/**保存保养标准 图片上传 */
export const imagesUploadUrl = '/facility/asset/assetDeviceLedger/upload'
export type ReqMaintenanceStdItemPages = PageType & {
  assetClassificationId?: number
  name?: string
}
export type ResMaintenanceStdItemPages = {
  id: number
  projectId: number
  projectName: string
  assetClassificationId: number
  assetClassification: string
  assetClassificationName: string
  name: string
  period: 1 | 2 | 3 | 4 | 5
  inputType: 1 | 2 | 3 | 4
  inputParams: {
    judgeOption: string
    judgeNormal: string
    min: number
    max: number
    check: string
    require: 0 | 1
  }
}
/**分页查询保养项 */
export const fetchMaintenanceStdItemPagesApi = (params: ReqMaintenanceStdItemPages) => {
  return GET<{ total: number; data: ResMaintenanceStdItemPages[] }>(
    '/facility/maintenance/std/item/queryByPage',
    params,
  )
}
/**保存保养项 */
export type ReqCreateMaintenanceStdItem = {
  projectId: number
  assetClassificationId: number
  assetClassification: string
  name: string
  period: 1 | 2 | 3 | 4 | 5
  inputType: 1 | 2 | 3 | 4
  inputParams: {
    judgeOption: string
    judgeNormal: string
    min: number
    max: number
    check: string
    require: 0 | 1
  }
}
export const createOrUpdateMaintenanceStditemApi = (params: ReqCreateMaintenanceStdItem) => {
  return POST('/facility/maintenance/std/item/save', params)
}
/**删除保养项 */
export const deleteMaintenanceStdItemApi = (params: { id: number }) => {
  return POSTENCODED('/facility/maintenance/std/item/delete', params)
}
/** 巡检标准 日志 */
//分页查询巡检项操作日志
export type ReqMaintenanceRecordPage = PageType
export type updateContentType = { fieldName: string; beforeValue: string; afterValue: string }
export type ResMaintenanceRecordList = {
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
export const fetchMaintenanceRecordPagesApi = (params: ReqMaintenanceRecordPage) => {
  return GET<{ total: number; data: ResMaintenanceRecordList[] }>(
    '/facility/fieldModifyRecord/maintenanceStdItemPage',
    params,
  )
}
