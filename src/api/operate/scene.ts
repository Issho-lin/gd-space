/*
 * @Author: linqibin
 * @Date: 2023-04-19 15:28:03
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-05 17:09:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export enum DataType {
  'ARRAY',
  'STRUCT',
  'INT',
  'FLOAT',
  'DOUBLE',
  'TEXT',
  'DATE',
  'ENUM',
  'BOOL',
}
export enum EventType {
  /** 信息 */
  'INFO_EVENT_TYPE',
  /** 告警 */
  'ALERT_EVENT_TYPE',
  /** 故障 */
  'ERROR_EVENT_TYPE',
}
export type DataSpecs = {
  /** 数据类型 */
  dataType: keyof typeof DataType
  /** 名称 */
  name: string
  /** 描述 */
  desc: string
  /** 最小 */
  min: number
  /** 最大 */
  max: number
  /** 步长 */
  step: number
  /** 单位 */
  unit: string
  /** 单位名称 */
  unitName: string
  /** 长度 */
  length: number
  /** 精度 */
  precise: number
  /** 默认值 */
  defaultValue: any
}

export type Properties = {
  /** 属性值的数据类型 */
  dataType: keyof typeof DataType
  /** 属性的标识符 */
  identifier: string
  /** 属性的名称 */
  name: string
  /** 说明 */
  desc: string
  /** 数据类型（dataType）为非列表型（INT、FLOAT、DOUBLE、TEXT、DATE、ARRAY）的数据 */
  dataSpecs: DataSpecs
  /** 数据类型（dataType）为列表型（ENUM、BOOL、STRUCT）的数据 */
  dataSpecsList: {
    dataType: keyof typeof DataType
    name: string
    value: number
    desc: string
  }[]
}
export type Services = {
  /** 服务标识 */
  identifier: string
  /** 服务名称 */
  serviceName: string
  /** 服务描述 */
  desc: string
  /** 服务类型ASYNC：异步调用；SYNC：同步调用 */
  callType: 'ASYNC' | 'SYNC'
  /** 输入参数 */
  inputParams: {
    dataType: string
    name: string
    /** 表示参数是输入参数还是输出参数 */
    direction: string
    identifier: string
    /** 排序 */
    paraOrder: string
    /** 数据类型（dataType）为非列表型（INT、FLOAT、DOUBLE、TEXT、DATE、ARRAY）的数据 */
    dataSpecs: DataSpecs
    /** 数据类型（dataType）为列表型（ENUM、BOOL、STRUCT）的数据 */
    dataSpecsList: {
      dataType: keyof typeof DataType
      name: string
      value: number
      desc: string
    }[]
  }[]
  /** 输出参数 */
  outputParams: {
    dataType: string
    name: string
    /** 表示参数是输入参数还是输出参数 */
    direction: string
    identifier: string
    /** 排序 */
    paraOrder: string
    /** 数据类型（dataType）为非列表型（INT、FLOAT、DOUBLE、TEXT、DATE、ARRAY）的数据 */
    dataSpecs: DataSpecs
    /** 数据类型（dataType）为列表型（ENUM、BOOL、STRUCT）的数据 */
    dataSpecsList: {
      dataType: keyof typeof DataType
      name: string
      value: number
      desc: string
    }[]
  }[]
}
export type Events = {
  /** 事件标识 */
  identifier: string
  /** 事件名称 */
  eventName: string
  /** 事件描述 */
  desc: string
  /** 事件类型；INFO_EVENT_TYPE：信息；ALERT_EVENT_TYPE：告警；ERROR_EVENT_TYPE：故障 */
  eventType: keyof typeof EventType
  /** 事件的输出参数 */
  outputData: {
    dataType: keyof typeof DataType
    name: string
    /** 表示参数是输入参数还是输出参数 */
    direction: string
    identifier: string
    /** 排序 */
    paraOrder: string
    /** 数据类型（dataType）为非列表型（INT、FLOAT、DOUBLE、TEXT、DATE、ARRAY）的数据 */
    dataSpecs: DataSpecs
    /** 数据类型（dataType）为列表型（ENUM、BOOL、STRUCT）的数据 */
    dataSpecsList: {
      dataType: keyof typeof DataType
      name: string
      value: number
      desc: string
    }[]
  }[]
}
export type ThingModelType = {
  properties: Properties[]
  services: Services[]
  events: Events[]
}
// 物模型
export const fetchThingModelApi = (params: { productCode: string }) => {
  return GET<ThingModelType>('/operation/thingModel/query', params)
}

export type SceneListParams = {
  projectId: number
  searchKey?: string
} & PageType

export type SceneListType = {
  id: number
  sceneName: string
  tenantId: number
  projectId: number
  sceneStatus: number
  sceneDesc: string
  executeNum: number
  lastExecuteTime: string
}
// 场景分页查询
export const fetchSceneListApi = (params: SceneListParams) => {
  return GET<{
    total: number
    data: SceneListType[]
  }>('/operation/projectScene/page', params)
}

export type AddSceneParams = {
  projectId: number
  sceneName: string
  sceneDesc: string
  triggerProductList: {
    productCode: string
    productName: string
    productId: number
    devId: number
    deviceId: string
    deviceCode: string
    deviceName: string
    eventsList: {
      id?: number | string
      eventCode: string
      eventName: string
      eventType: string
      eventTypeName: string
      eventCondition: string
      eventConditionValue: string
      eventValueName: string
    }[]
    attributeList: {
      id?: number | string
      attrCode: string
      attrName: string
      attrCondition: string
      attrConditionValue: string
      attrValueName: string
    }[]
  }[]
  triggerTimeList: {
    timeType: number
    timeWeek?: string
    triggerTime: string
    startTime?: string
    endTime?: string
  }[]
  limitProductList: {
    productCode: string
    productName: string
    productId: number
    devId: number
    deviceId: string
    deviceCode: string
    deviceName: string
    eventsList: {
      id?: number | string
      eventCode: string
      eventName: string
      eventType: string
      eventTypeName: string
      eventCondition: string
      eventConditionValue: string
      eventValueName: string
    }[]
    attributeList: {
      id?: number | string
      attrCode: string
      attrName: string
      attrCondition: string
      attrConditionValue: string
      attrValueName: string
    }[]
  }[]
  limitTimeList: {
    timeType: number
    timeWeek?: string
    limitStartTime: string
    limitEndTime: string
    startTime?: string
    endTime?: string
  }[]
  activeProductList: {
    productCode: string
    productName: string
    productId: number
    devId: number
    deviceId: string
    deviceCode: string
    deviceName: string
    serviceList: {
      id?: number | string
      serviceCode: string
      serviceName: string
      serviceInputParam: string
      serviceOutputParam: string
    }[]
    attributeList: {
      id?: number | string
      attrCode: string
      attrName: string
      attrValue: string
      attrValueName: string
    }[]
  }[]
  messageList: {
    schemeName: string
    ruleName: string
    notifyContent: string
    notifyMethod: number
    displayMethod: number
    ruleTimeMin: number
    ruleTimeHour: number
    notifyTerminal: string
    pushLevel: string
    notifyApp: string
    messageUserList: {
      userId: number
      userName: string
    }[]
  }[]
  workOrderList: {
    workOrderTempId: number
    workOrderContent: string
    workOrderPic: string
    ruleTimeMin: number
    ruleTimeHour: number
  }[]
  reservePlanList: {
    libId: number
    libName: string
    reserveId: number
    reserveName: string
  }[]
}
// 创建场景
export const addSceneApi = (params: AddSceneParams) => {
  return POST('/operation/projectScene/save', params)
}

export type EditSceneParams = AddSceneParams & { id: number }
// 编辑场景
export const updateSceneApi = (params: EditSceneParams) => {
  return POST('/operation/projectScene/update', params)
}

export type SceneDetailType = EditSceneParams
// 查看场景详情
export const getSceneDetailApi = (params: { sceneId: number }) => {
  return GET<SceneDetailType>('/operation/projectScene/detail', params)
}

// 删除场景
export const deleteSceneApi = (params: { sceneId: number }) => {
  return POST('/operation/projectScene/delete', params)
}

export type InvokeSceneParams = {
  sceneId: number
  /** 状态，0停用，1启用 */
  sceneStatus: number
}
// 场景-启用/禁用
export const invokeSceneApi = (params: InvokeSceneParams) => {
  return POST('/operation/projectScene/active', params)
}

export type SceneTemplateType = {
  id: number
  tempName: string
  tenantId: number
  /** 状态，0停用，1启用 */
  sceneStatus: number
  sceneType: number
  sceneDesc: string
  creator: string
  modifier: string
  createTime: string
  updateTime: string
}
export type SceneTemplateParams = PageType & {
  searchKey?: string
  sceneStatus?: number
}
// 场景模板分页查询
export const fetchSceneTemplateListApi = (params: SceneTemplateParams) => {
  return GET<{
    total: number
    data: SceneTemplateType[]
  }>('/operation/templateScene/list', params)
}

export type AddTemplateParams = {
  tempName: string
  sceneDesc: string
  triggerProductList: {
    productCode: string
    productName: string
    productId: number
    eventsList: {
      id?: number | string
      eventCode: string
      eventName: string
      eventType: string
      eventTypeName: string
      eventCondition: string
      eventConditionValue: string
      eventValueName: string
    }[]
    attributeList: {
      id?: number | string
      attrCode: string
      attrName: string
      attrCondition: string
      attrConditionValue: string
      attrValueName: string
    }[]
  }[]
  triggerTimeList: {
    timeType: number
    timeWeek?: string
    triggerTime: string
    startTime?: string
    endTime?: string
  }[]
  limitProductList: {
    productCode: string
    productName: string
    productId: number
    limitEventsList: {
      id?: number | string
      eventCode: string
      eventName: string
      eventType: string
      eventTypeName: string
      eventCondition: string
      eventConditionValue: string
      eventValueName: string
    }[]
    limitAttributeList: {
      id?: number | string
      attrCode: string
      attrName: string
      attrCondition: string
      attrConditionValue: string
      attrValueName: string
    }[]
  }[]
  limitTimeList: {
    timeType: number
    timeWeek?: string
    limitStartTime: string
    limitEndTime: string
    startTime?: string
    endTime?: string
  }[]
  activeProductList: {
    productCode: string
    productName: string
    productId: number
    serviceList: {
      id?: number | string
      serviceCode: string
      serviceName: string
      serviceInputParam: string
      serviceOutputParam: string
    }[]
    attributeList: {
      id?: number | string
      attrCode: string
      attrName: string
      attrValue: string
      attrValueName: string
    }[]
  }[]
  messageList: {
    schemeName: string
    ruleName: string
    notifyContent: string
    notifyMethod: number
    displayMethod: number
    ruleTimeMin: number
    ruleTimeHour: number
    notifyTerminal: string
    pushLevel: string
    notifyApp: string
  }[]
  workOrderList: {
    workOrderTempId: number
    workOrderContent: string
    workOrderPic: string
    ruleTimeMin: number
    ruleTimeHour: number
  }[]
  reservePlanList: {
    libId: number
    libName: string
    reserveId: number
    reserveName: string
  }[]
}

// 创建场景模板
export const addSceneTemplateApi = (params: AddTemplateParams) => {
  return POST('/operation/templateScene/add', params)
}

export type EditTemplateParams = { id: number } & AddTemplateParams
// 编辑场景模板
export const updateSceneTemplateApi = (params: EditTemplateParams) => {
  return POST('/operation/templateScene/modify', params)
}

// 删除场景模板
export const deleteSceneTemplateApi = (params: { id: number }) => {
  return POST('/operation/templateScene/delete', params)
}

export type SceneTempDetailType = EditTemplateParams
// 场景模板详情
export const getSceneTemplateDetailApi = (params: { tempId: number }) => {
  return GET<SceneTempDetailType>('/operation/templateScene/query', params)
}

export type InvokeTemplateParams = {
  id: number
  /** 状态，0停用，1启用 */
  sceneStatus: number
}
// 启用/禁用场景模板
export const invokeSceneTemplateApi = (params: InvokeTemplateParams) => {
  return POST('/operation/templateScene/enableStatus', params)
}

export type CategoryType = {
  categoryId: string
  categoryName: string
}

export type SubCategoryType = {
  categoryId: string
  categoryName: string
  subCategoryId: string
  subCategoryName: string
}

export type ProductType = {
  productId: number
  productCode: string
  productName: string
  categoryId: string
  categoryName: string
  subCategoryId: string
  subCategoryName: string
}

export type CategoryTreeType = CategoryType & {
  subCategoryList: SubCategoryType[]
}

// 大小类二级树
export const fetchCategoryTreeApi = () => {
  return GET<CategoryTreeType[]>('/platform/info/category')
}

export type ProductTreeType = CategoryType & {
  subCategoryList: (SubCategoryType & {
    productInfo: ProductType[]
  })[]
}
// 大小类产品三级树
export const fetchProductTreeApi = (params?: { projectId: number }) => {
  return GET<ProductTreeType[]>('/platform/info/product', params)
}

export type ProductPageParams = PageType & {
  categoryId?: string
  subCategoryId?: string
  productName?: string
  searchKey?: string
}

// 产品分页
export const fetchProductPageApi = (params: ProductPageParams) => {
  return GET<{
    total: number
    data: ProductType[]
  }>('/platform/info/page', params)
}

export type DevicePageParams = PageType & {
  projectId: number
  categoryId?: string
  subCategoryId?: string
  productId?: number
  searchKey?: string
}

export type DeviceType = ProductType & {
  id: number
  deviceId: string
  deviceName: string
  deviceCode: string
  projectId: number
}
// 设备分页
export const fetchDevicePageApi = (params: DevicePageParams) => {
  return GET<{
    total: number
    data: DeviceType[]
  }>('/platform/device/page', params)
}
