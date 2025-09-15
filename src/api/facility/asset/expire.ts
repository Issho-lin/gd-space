import { GET, POST } from '@/utils/request'

export type ResAssetExpireConfig = {
  createId: number
  createTime: string
  daysBeforeExpire: number
  expireNode: string
  id: number
  messageReminderTime: string
  messageType: number
  projectId: number
  projectName: string
  sceneCode: string
  sceneName: string
  tenantId: number
  updateId: number
  updateTime: string
}

/** 查询资产到期配置列表 */
export const getAssetExpireConfigListApi = (params?: { projectId?: number }) => {
  return POST<ResAssetExpireConfig[]>('/facility/assetMaturityAlertSetting/querySetList', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ReqAddAssetExpireConfig = {
  classificationList: {
    classificationId: number
    code: string
    label: string
  }[]
  daysBeforeExpire: number
  expireNode: string
  messageReminderTime: string
  /** 消息类型（0-到期提醒 1-即将到期提前提醒） */
  messageType: number
  notifierList: {
    id: number
    employeeCode: string
    employeeId: number
    employeeName: string
    roleCode: string
    roleId: number
    roleName: string
    /** 选择维度(0-员工 1-角色) */
    selectDimension: number
  }[]
  projectId: number
  projectName: string
  sceneName: string
}
/** 资产到期预警设置保存 */
export const saveAssetExpireConfigApi = (params: ReqAddAssetExpireConfig) => {
  return POST('/facility/assetMaturityAlertSetting/save', params)
}

export type ReqUpdateAssetExpireConfig = ReqAddAssetExpireConfig & {
  id: number
}
/** 资产到期预警设置修改 */
export const updateAssetExpireConfigApi = (params: ReqUpdateAssetExpireConfig) => {
  return POST('/facility/assetMaturityAlertSetting/update', params)
}

export type ReqAssetExpirePage = PageType & {
  maturityAlertSettingId: number
  projectId?: number
  searchKey?: string
  expireStatus?: number
}
export type ResAssetExpirePage = {
  approverName: string
  assetImage: string
  assetPropertyName: string
  assetStatusId: number
  assetStatusName: string
  auditStatus: number
  brandId: string
  brandName: string
  classificationId: number
  classificationIdName: string
  classificationParentId: number
  cost: number
  createBy: number
  createByName: string
  createTime: string
  deviceName: string
  deviceNumber: string
  extendedInfo: string
  id: number
  location: string
  modelNumber: string
  projectId: number
  projectName: string
  purchaseMode: string
  remark: string
  space: string
  stopUseDate: string
  tenantId: number
  updateBy: number
  updateByName: string
  updateTime: string
}
/** 设备资产到期分页查询 */
export const getAssetExpirePageApi = (params: ReqAssetExpirePage) => {
  return GET<{
    total: 0
    data: ResAssetExpirePage[]
  }>('/facility/assetMaturityAlertSetting/page', params)
}

export type ResTree = {
  id: number
  code: string
  label: string
  children: ResTree[]
}

export type ResAssetExpireConfigDetail = ReqAddAssetExpireConfig & {
  treeList: ResTree[]
}

/** 查询资产到期提醒设置详情 */
export const getAssetExpireConfigDetailApi = (params: { id: number }) => {
  return GET<ResAssetExpireConfigDetail>(
    '/facility/assetMaturityAlertSetting/queryInfoById',
    params,
  )
}

/** 删除资产到期预警配置 */
export const deleteAssetExpireConfigApi = (params: { id: number }) => {
  return GET('/facility/assetMaturityAlertSetting/delete', params)
}
