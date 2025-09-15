import { GET, POST } from '@/utils/request'

export type SystemTreeType = {
  id: string
  groupId: number
  devId: number
  /** 关联设备名称 */
  devName: string
  deviceCode: string
  parentId: number
  deviceName: string
  showProductImage: string
  /** 设备实时数据 */
  ibmsDeviceDataReals: {
    /** iot设备名称 */
    deviceCode: string
    dataItemId: string
    dataItemName: string
    collectTime: string
    collectData: string
    collectDataDesc: string
    unit: string
    createTime: string
    id: number
  }[]
  children: SystemTreeType[]
}
/** 系统监测树 */
export const fetchSystemTreeApi = (params: { groupId: number }) => {
  return GET<SystemTreeType[]>('/platform/bas/getTree', params)
}

export type SystemGroupParams = {
  projectId?: number
  /** smart_building_control */
  categoryId: string
  subCategoryId: string
}
export type SystemGroupType = {
  id: number
  projectId: number
  groupCode: string
  groupName: string
  categoryId: string
  subCategoryId: string
  createTime: string
  creator: string
  updateTime: string
  modifier: string
  position: string
}
/** 系统监测分组查询 */
export const fetchSystemGroupApi = (params: SystemGroupParams) => {
  return POST<SystemGroupType[]>('/platform/ibms/deviceSystemMonitor/queryList', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type AddSystemGroupParams = {
  projectId: number
  groupName: string
  /** smart_building_control */
  categoryId: string
  subCategoryId: string
}
/** 系统监测分组添加 */
export const addSystemGroupApi = (params: AddSystemGroupParams) => {
  return POST('/platform/ibms/deviceSystemMonitor/add', params)
}

export type EditSystemGroupParams = AddSystemGroupParams & { id: number }
/** 系统监测分组编辑 */
export const editSystemGroupApi = (params: EditSystemGroupParams) => {
  return POST('/platform/ibms/deviceSystemMonitor/update', params)
}

/** 系统监测分组删除 */
export const deleteSystemGroupApi = (params: { id: number }) => {
  return GET('/platform/ibms/deviceSystemMonitor/delete', params)
}

export type SystemDeviceParams = {
  projectId: number
  /** smart_building_control */
  categoryId: string
  subCategoryId: string
}
export type SystemDeviceType = {
  id: number
  tenantId: number
  productId: number
  productName: string
  deviceId: string
  deviceName: string
  deviceStatus: number
  lastOnlineTime: string
  creator: string
  modifier: string
  createTime: string
  updateTime: string
  projectId: number
  projectName: string
  categoryId: string
  categoryName: string
  subCategoryId: string
  subCategoryName: string
  deviceMac: string
  deviceIp: string
  deviceSn: string
  subnetMask: string
  dnsServer: string
  activeTime: string
  supplierId: number
  supplierName: string
  buildingId: number
  buildingName: string
  floorId: number
  floorName: string
  position: string
  deviceCode: string
  runStatus: number
  protocolType: number
  temp1: string
  temp2: string
  showProductImage: string
}
/** 系统监测查询设备列表 */
export const fetchSystemDeviceListApi = (params: SystemDeviceParams) => {
  return POST<SystemDeviceType[]>('/platform/bas/queryByCategoryId', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type SystemDevicePropParams = {
  projectId: number
  /** 设备编码，取设备列表查询里面的deviceId */
  deviceCode: string
}
export type SystemDevicePropType = {
  id: number
  projectId: number
  deviceCode: string
  dataItemId: number
  dataItemName: string
  unit: string
  isFocus: number
  isHide: number
  deleteFlag: number
  createTime: string
  createId: number
  createUserName: string
  updateTime: string
  updateId: number
  updateUserName: string
}
/** 系统监测查询设备属性 */
export const fetchSystemDevicePropApi = (params: SystemDevicePropParams) => {
  return POST<SystemDevicePropType[]>('/platform/ibms/deviceProperty/queryList', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type AddSystemDeviceParams = {
  groupId: number
  devId: number
  devName: string
  deviceCode: string
  parentId: number
  deviceName: string
  /** 设备属性主键ids, 勾选多个逗号隔开 */
  ids: string
  showProductImage?: string
}
/** 系统监控设备添加 */
export const addSystemDeviceApi = (params: AddSystemDeviceParams) => {
  return POST<SystemTreeType>('/platform/bas/add', params)
}

export type EditSystemDeviceParams = {
  id: string
  groupId: number
  devId: number
  deviceName: string
  /** 设备属性主键ids, 勾选多个逗号隔开 */
  ids: string
}
/** 系统监控设备编辑 */
export const editSystemDeviceApi = (params: EditSystemDeviceParams) => {
  return POST<SystemTreeType>('/platform/bas/update', params)
}

/** 系统监控设备删除 */
export const deleteSystemDeviceApi = (params: { id: string }) => {
  return GET('/platform/bas/delete', params)
}

/** 保存图谱关系 */
export const saveCanvasDotApi = (params: { id: number; position: string }) => {
  return POST('/platform/ibms/deviceSystemMonitor/savePosition', params)
}
