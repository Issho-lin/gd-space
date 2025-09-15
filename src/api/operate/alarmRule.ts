import { GET, POST } from '@/utils/request'

export type ReqAlarmConfigPages = PageType & {
  projectId?: number
  searchKey?: string
}

export type ResAlarmConfigPages = {
  id: number
  configCode: string
  alarmLevel: string
  alarmStatus: string
  configName: string
  configDesc: string
  projectId: number
  projectCode: string
  projectName: string
  createTime: number
  alarmTypeCode: string
  alarmTypeName: string
  responseLevel: string
}

export const getAlarmConfigApi = (params: ReqAlarmConfigPages) => {
  return GET<{
    total: number
    data: ResAlarmConfigPages[]
  }>('/operation/alarmConfig/page', params)
}

export type ReqAddAlarmConfig = {
  alarmType: number
  alarmLevel: string
  alarmStatus: string
  configName: string
  configDesc: string
  projectId: number
  projectCode: string
  projectName: string
}

export const addAlarmConfigApi = (params: ReqAddAlarmConfig) => {
  return POST('/operation/alarmConfig/save', params)
}

export type ReqUpdateAlarmConfig = {
  id: number
} & ReqAddAlarmConfig

export const updateAlarmConfigApi = (params: ReqUpdateAlarmConfig) => {
  return POST('/operation/alarmConfig/update', params)
}

export type ReqInvokeAlarmConfig = {
  configId: number
  alarmStatus: string
}
export const invokeAlarmConfigApi = (params: ReqInvokeAlarmConfig) => {
  return POST('/operation/alarmConfig/active', params)
}

export type ReqDeleteAlarmConfig = {
  configId: number
}

export const deleteAlarmConfigApi = (params: ReqDeleteAlarmConfig) => {
  return POST('/operation/alarmConfig/delete', params)
}

export type ReqAlarmRule = {
  configId: number
}
export type ResAlarmRule = {
  configId: number
  silenceTime: number
  noticeMethod: string
  alarmStrategy: 'OR' | 'AND'
  alarmRuleList: {
    id: number
    productKey: string
    productName: string
    deviceNumber: string
    did: string
    deviceName: string
    propertyIdentifier: string
    identifierName: string
    operator: string
    value: string
    valueName: string
    alarmTriggerType: string
    alarmName?: string
    typeName?: string
    typeCode?: string
  }[]
  pushLevel: string
  pushLevelName: string
  notifyUserList: {
    userId: number
    userName: string
    mobile: string
  }[]
  alarmUpgradeRequestList: {
    silenceTime: number
    pushLevel: string
    pushLevelName: string
    noticeMethod: string
    alarmUpgradeUserRequestList: {
      userId: string
      userName: string
      mobile: string
    }[]
  }[]
}
export const getAlarmRuleApi = (params: ReqAlarmRule) => {
  return GET<ResAlarmRule>('/operation/alarmRule/getAlarmRule', params)
}

export type ReqSaveAlarmRule = {
  configId?: number
  silenceTime: number
  pushLevel: string
  pushLevelName: string
  noticeMethod: string
  alarmStrategy: 'OR' | 'AND'
  alarmRuleList: {
    productKey: string
    productName: string
    deviceNumber: string
    did: string
    propertyIdentifier: string
    identifierName: string
    operator: string
    value: string
    valueName: string
    alarmTriggerType: string
    alarmName?: string
  }[]
  alarmUpgradeRequestList: {
    silenceTime: number
    pushLevel: string
    pushLevelName: string
    noticeMethod: string
    alarmUpgradeUserRequestList: {
      userId: string
      userName: string
      mobile: string
    }[]
  }[]
}

export const saveAlarmRuleApi = (params: ReqSaveAlarmRule) => {
  return POST('/operation/alarmRule/saveBatch', params)
}

export type ReqIotProduct = {
  searchKey?: string
  projectId?: number
}
export type ResIotProduct = {
  productId: number
  productCode: string
  productName: string
}
/** Iot产品 */
export const getIotProductApi = (params: ReqIotProduct) => {
  return GET<ResIotProduct[]>('/platform/info/iotProduct', params)
}

export type ReqIotDevice = {
  projectId: number
  productId: number
  typeCode?: string
}
export type ResIotDevice = {
  id: number
  deviceId: string
  deviceName: string
  projectId: number
  deviceCode: string
}
/** Iot根据产品获取设备 */
export const getIotDeviceApi = (params: ReqIotDevice) => {
  return GET<ResIotDevice[]>('/platform/device/getDevByProductId', params)
}

export type ResAlarmType = {
  id: number
  alarmType: string
  /** 响应程度,紧急:URGENT;严重:SERIOUS;普通:ORDINARY"; */
  responseLevel: string
  alarmCode: string
}
/** 获取告警类型下拉列表 */
export const getAlarmTypeListApi = () => {
  return GET<ResAlarmType[]>('/platform/alarmType/list')
}
