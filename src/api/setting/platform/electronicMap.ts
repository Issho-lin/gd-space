/*
 * @Author: linqibin
 * @Date: 2024-01-05 14:13:05
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-18 14:49:15
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export const UPLOAD_EMAP_URL = '/platform/emap/upload'

export type ReqElectronicMap = {
  projectId: number
  areaCode?: string
  buildId?: number
  floorId?: number
  /** 地图类型：项目-1，区域-2，楼层-3 */
  type: number
}

export type ResElectronicMap = {
  id: number
  projectId: number
  areaCode: string
  buildId: number
  floorId: number
  type: number
  imgPath: string
  baseUrl: string
}

export const getElectronicMapApi = (params: ReqElectronicMap) => {
  return GET<ResElectronicMap>('/platform/emap/getEMap', params)
}

export type ReqAddEMap = {
  projectId: number
  areaCode: string
  buildId: number
  floorId: number
  type: number
  imgPath: string
}

export const addElectronicMapApi = (params: ReqAddEMap) => {
  return POST('/platform/emap/addEMap', params)
}

export type ReqUpdateEmap = ReqAddEMap & {
  id: number
}
export const updateElectronicMapApi = (params: ReqUpdateEmap) => {
  return POST('/platform/emap/updateEMap', params)
}

export type ResAreaBuildFloorTree = {
  projectId: number
  dataId: string
  dataName: string
  /** 类型，project项目、build楼栋、area区域 */
  dataType: string
  parentId: string
  child: ResAreaBuildFloorTree[]
}
/** 获取区域-楼栋-楼层树信息 */
export const getAreaBuildFloorTreeApi = (params: { projectId: number }) => {
  return GET<ResAreaBuildFloorTree[]>('/account/build/getBuildTree', params)
}

export type ReqEmapDeviceTree = {
  projectId: number
  areaCode?: string
  buildId?: number
  floorId?: number
}
export type ResEmapDeviceTree = {
  name: string // 大类
  code: string
  pointRate: string
  child: {
    name: string // 小类
    code: string
    pointRate: string
    child: {
      name: string // 设备类型
      code: string
      pointRate: string
      deviceList: {
        id: number
        deviceName: string
        deviceId: string
        typeCode: string
        emapId: number
        point: string
      }[] // 设备
    }[]
  }[]
}
/** 产品分类-设备树结构 */
export const getEmapDeviceTreeApi = (params: ReqEmapDeviceTree) => {
  return GET<ResEmapDeviceTree[]>('/platform/emap/getTypeTree', params)
}

export type ReqEmapPointRegistration = {
  emapId: number
  deviceId: number
  point: string
  projectId: number
  areaCode?: string
  buildingId?: number
  floorId?: number
}[]
/** 点位注册 */
export const emapPointRegistrationApi = (params: ReqEmapPointRegistration) => {
  return POST('/platform/emap/pointRegistration', params, 'json', { __NO_SURVEY__: true })
}

export type ResEmapPoints = {
  id: number
  emapId: number
  deviceId: number
  point: string
  runStatus: number
  strDeviceId: string
  /** 0未激活;1在线;2离线 */
  deviceStatus: number
}
/** 查询点位 */
export const getEmapPointListApi = (params: { eMapId: number }) => {
  return GET<ResEmapPoints[]>('/platform/emap/getPointList', params)
}

export type ReqPointDetail = {
  eMapId: number
  deviceId: number
}
export type ResPointDetail = {
  id: number
  productId: number
  productName: string
  productCode: string
  deviceId: string
  deviceName: string
  deviceStatus: number
  lastOnlineTime: string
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
  buildingId: number
  buildingName: string
  floorId: number
  floorName: string
  position: string
  deviceCode: string
  typeCode: string
  areaCode: string
  point3d: string
  pointCreateTime: string
  longitude: string
  latitude: string
  areaName: string
  runStatus: number
}
/** 设备点位详情 */
export const getPointDetailApi = (params: ReqPointDetail) => {
  return GET<ResPointDetail>('/platform/emap/getPointDetail', params)
}

export type ReqDeviceRelation = PageType & {
  deviceId: number
}
export type ResDeviceRelation = {
  relationDeviceId: number
  devId: number
}
/** 查询关联的设备 */
export const getDeviceRelationByDeviceIdApi = (params: ReqDeviceRelation) => {
  return GET<{
    total: number
    data: ResDeviceRelation[]
  }>('/platform/productDeviceRelation/page', params)
}

export type ResMapDevStat = {
  total: number
  notActive: number
  onLine: number
  offLine: number
  alarmCount: number
}
export const getMapDevStatApi = (params: { eMapId: number }) => {
  return GET<ResMapDevStat>('/platform/emap/getMapDevStat', params)
}

export type ReqOrgSpaceTree = {
  orgId: number
  orgType: number
}
export type ResOrgSpaceTree = {
  parentId: string
  dataId: string
  dataName: string
  dataPoint: string
  dataType: string
  /** true 已注册，false 未注册 */
  register: boolean
  registerNum: number
  totalNum: number
  children: {
    parentId: string
    dataId: string
    dataName: string
    dataPoint: string
    dataType: string
    /** true 已注册，false 未注册 */
    register: boolean
    registerChild: number
    totalChildren: number
    children: ResOrgSpaceTree['children']
  }[]
}
export const getOrgSpaceTreeApi = (params: ReqOrgSpaceTree) => {
  return GET<ResOrgSpaceTree[]>('/platform/emap/orgProj/getTreePoint', params)
}

export type ReqRegisterSpace = {
  emapId: number
  allOrgProj: {
    parentId: string
    dataId: string
    dataType: string
  }[]
  saveOrgProj: {
    parentId: string
    dataId: string
    dataName: string
    dataPoint: string
    dataType: string
  }[]
}
export const registerOrgProjSpaceApi = (params: ReqRegisterSpace) => {
  return POST('/platform/emap/orgProj/register', params, 'json', { __NO_SURVEY__: true })
}

export type ReqSpacePoints = {
  eMapId: number
  dataType?: string
}
export type ResSpacePoints = {
  parentId: string
  dataId: string
  dataName: string
  dataPoint: string
  dataType: string
}
export const getRegisterSpcePointsApi = (params: ReqSpacePoints) => {
  return GET<ResSpacePoints[]>('/platform/emap/orgProj/getPoint', params)
}

export type ResUserOrgProj = {
  orgId: number
  parentId: number
  orgName: string
  orgType: string
  children: ResUserOrgProj[]
}
export const getUserOrgProjApi = () => {
  return GET<ResUserOrgProj[]>('/account/common/getUserOrgProj')
}

export type ResMapOrgRes = {
  orgId: number
  parentId: number
  orgName: string
  orgType: string
  longitude: string
  latitude: string
  projNum: number
  children: ResMapOrgRes[]
}
export const getMapOrgResApi = () => {
  return GET<ResMapOrgRes[]>('/account/common/getMapOrgRes')
}

export type ReqLastWarningInfoByDevice = {
  deviceId: string
  subCategoryId?: string
}
export type ResLastWarningInfoByDevice = {
  id: number
  deviceId: number
  deviceCode: string
  name: string
  grade: string
  content: string
  alarmTypeName: string
  alarmTime: string
  deviceName: string
  installAddress: string
  gradeName: string
  alarmAddress: string
  workOrderId: number
  status: number
  relationDvList: {
    id: number
    deviceId: string
    relationDeviceId: string
    devId: number
    devName: string
    createTime: string
    productTypeCode: string
    deviceStatus: number
    deviceStatusDes: string
    position: string
  }[]
}
export const getLastWarningInfoByDeviceApi = (params: ReqLastWarningInfoByDevice) => {
  return GET<ResLastWarningInfoByDevice>(
    '/platform/ibms/warninginfo/getLastWarningInfoByDevice',
    params,
  )
}
