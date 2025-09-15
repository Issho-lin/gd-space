import { GET, POST } from '@/utils/request'
import type { CategoryKey } from './device'

export type ResAreaTree = {
  id: number
  areaName: string
  parentId: number
  /** 区域级别0 园区3 房间 */
  level: number
  sort: number
  mapUrl: string
  planeSize: number
  ancestors: string
  deptIds: string
  position: string
  children: ResAreaTree[]
}

/** 查询区域树 */
export const getAreaTreeApi = () => {
  return GET<ResAreaTree[]>('/platform/efflight/effLightArea/tree')
}

export type ReqByAreaId = {
  areaId: number
}

export type ResLightingDevice = {
  deviceId: number
  deviceName: string
  parentId: number
  productId: string
  areaId: number
  areaName: string
  position: string
  serialNumber: string
  /** 状态 在线：online 离线：offline 未激活：notActive */
  status: string
  categoryKey: `${CategoryKey}`
}

/** 根据区域获取设备列表 */
export const getDeviceListByAreaApi = (params: ReqByAreaId) => {
  return GET<ResLightingDevice[]>('/platform/efflight/effLightDevice/queryDeviceByArea', params)
}

export type ReqByDeviceId = {
  deviceId: number
}

export type ResDeviceMonitorData = {
  deviceId: number
  productId: string
  areaId: number
  property: string
  propertyName: string
  /** 原始值 */
  rawValue: string
  tenantId: number
  createTime: string
}
/** 获取设备监测数据 */
export const getDeviceMonitorDataApi = (params: ReqByDeviceId) => {
  return GET<ResDeviceMonitorData[]>(
    '/platform/efflight/effLightMonitor/queryMonitorByDevice',
    params,
  )
}

export type ReqAddCanvasDevice = {
  areaId: number
  deviceId: number
  /** id集合,因数据跟ibms有区别，传该集合时格式为产品id_设备id_设备属性,保证唯一性 */
  ids: string[]
  parentId: string | null
}
/** 添加画布设备 */
export const addCanvasDeviceApi = (params: ReqAddCanvasDevice) => {
  return POST('/platform/efflight/effLightMonitoringGroupDevice/add', params)
}

export type ReqEditCanvasDevice = ReqAddCanvasDevice & {
  id: string
}
/** 编辑画布设备 */
export const editCanvasDeviceApi = (params: ReqEditCanvasDevice) => {
  return POST('/platform/efflight/effLightMonitoringGroupDevice/update', params)
}

/** 删除画布设备 */
export const deleteCanvasDeviceApi = (params: { id: string }) => {
  return GET('/platform/efflight/effLightMonitoringGroupDevice/delete', params)
}

export type ResCanvasDevice = {
  id: string
  areaId: number
  deviceId: number
  deviceName: string
  parentId: string
  categoryKey: `${CategoryKey}`
  productId: string
  children: ResCanvasDevice[]
  effLightDeviceDataReals: {
    deviceId: string
    property: string
    propertyName: string
    propertyValue: string
    collectTime: string
  }[]
}
/** 获取画布设备 */
export const getCanvasDeviceApi = (params: ReqByAreaId) => {
  return GET<ResCanvasDevice[]>('/platform/efflight/effLightMonitoringGroupDevice/getTree', params)
}

export type ReqCanvasPoint = {
  /** 区域id */
  id: number
  position: string
}
/** 保存画布点位信息 */
export const saveCanvasPointApi = (params: ReqCanvasPoint) => {
  return POST('/platform/efflight/effLightMonitor/savePosition', params)
}
