/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-21 14:01:31
 * @Description: 公共接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST, POSTFORM } from '@/utils/request'

export type DefOrgType = {
  orgId?: number
  orgName?: string
  orgType?: string
  groupType?: string
}

export type ResMenuType = {
  resId: string
  resName: string
  resType: string
  resUrl: string
  sort: number
  parentId: string | number
  resCode: string
  parentName: string
  children?: ResMenuType[]
  grandName?: string
  grandId?: string
  tenantId?: number
}
export type ResOrgType = {
  orgId: number
  orgLevel: number
  orgName: string
  orgType: string
  sort: number
  parentId: number
  groupType: string
  children?: ResOrgType[]
}

export type LogoInfoType = {
  companyLogo?: string
  companyName?: string
  webTabIcon?: string
  webTabName?: string
  secondCompanyLogo?: string
}

export type UserResOrgType = {
  defOrg: DefOrgType
  resMenu: ResMenuType[]
  resOrg: ResOrgType[]
  logoInfo: LogoInfoType
}

export type UserInfoType = {
  userId: number
  realName: string
  loginName: string
  headPhoto: string
  mobile: string
  email: string
  roleNames: string
}

export type FetchOptionsType = {
  id: number
  strId: string
  code: string
  name: string
}
export type FetchFloorOptionsType = {
  floorId: number
  floorName: string
  floorCode: string
}

export type ImportParams = {
  file: File
  projectId?: number
  building?: number
}

export type ExportExcelModuleType =
  | 'house'
  | 'resident'
  | 'staff'
  | 'floor'
  | 'carport'
  | 'scheduling.week'
  | 'scheduling.month'
  | 'facilityAssetClassify'
  | 'facilityAssetLedger'
  | 'facilityStashUnit'
  | 'facilityStashClassify'
  | 'facilityStashMaterial'
  | 'facilityQualityConfigQuestion'
  | 'facilityQualityConfigMajor'
  | 'facilityQualityStandardMetrics'

// 用户资源（菜单，机构）
export const fetchUserResOrgApi = () => {
  return GET<UserResOrgType>('/account/res/userResOrg')
}
// 机构树
export const fetchOrgTreeApi = () => {
  return GET<ResOrgType[]>('/account/org/userOrgInfo')
}
// 侧边菜单
export const fetchSubResMenuApi = (params: { parentId: string }) => {
  return GET<ResMenuType[]>('/account/res/subRes', params)
}
// 切换机构
export const dispatchChangeOrgApi = (params: { orgId: number; orgType: string }) => {
  return POST('/account/org/changeOrg', params)
}
// 项目下拉
export const fetchProjectOptionsApi = () => {
  return GET<FetchOptionsType[]>('/account/common/project/list')
}
// 楼栋下拉
export const fetchBuildingOptionsApi = (params: { projectId: number }) => {
  return GET<FetchOptionsType[]>('/account/common/building/list', params)
}
// 楼层下拉
export const fetchFloorOptionsApi = (params: { buildingId: number }) => {
  return GET<FetchFloorOptionsType[]>('/account/floor/getFloorByBuildId', params)
}
// 房屋下拉
export const fetchHouseOptionsApi = (params: { buildingId: number }) => {
  return GET<FetchOptionsType[]>('/account/common/house/list', params)
}

// 图片上传地址
export const uploadUrl = '/account/file/upload'
export const appUploadUrl = '/account/app/file/upload'
// 图片上传
export const dispatchUploadFileApi = (
  data: { file: File | Blob; bucketId?: number },
  params?: Record<string, any>,
  url = uploadUrl,
) => {
  return POSTFORM<string>(url, data, 'json', params)
}

export type CategoryOptionsType = {
  categoryId: string
  categoryName: string
  categoryStatus: number
  productSubCategoryNum: number
}
// 产品大类下拉
export const fetchProductCategoryOptionsApi = () => {
  return GET<CategoryOptionsType[]>('/platform/common/productCategory/list')
}
// 产品小类下拉
export const fetchProductSubCategoryOptionsApi = (params?: { productCategoryId?: string }) => {
  return GET<FetchOptionsType[]>('/platform/common/productSubCategory/list', params)
}

export type FetchProductOptionsParams = {
  subCategoryId?: string
  status?: 1
}
// 产品下拉
export const fetchProductOptionsApi = (params?: FetchProductOptionsParams) => {
  return GET<FetchOptionsType[]>('/platform/common/product/list', params)
}
// 厂商下拉
export const fetchSupplierOptionsApi = (params?: { supplierType: number }) => {
  return GET<FetchOptionsType[]>('/platform/common/supplier/list', params)
}

// 门禁厂商下拉
export const fetchAccessSupplierOptionsApi = (params?: {
  productCategoryId?: string
  subCategoryId?: string
}) => {
  return GET<FetchOptionsType[]>('/platform/common/supplierList/get', params)
}
// 根据厂商id，查产品列表
export const fetchAccessProductOptionsApi = (params?: { supplierId?: number }) => {
  return GET<FetchOptionsType[]>('/platform/common/productList/get', params)
}

export type ConstantsParamsType =
  | 'product_info.product_protocol' // 设备接入协议
  | 'product_info.network_mode' // 通讯方式
  | 'product_info.module_brand' // 模组品牌
  | 'product_info.module_protocol' // 模组品牌对应的接入方式
  | 'device_space.access_type' // 门禁类型
  | 'device_space.open_mode' // 开门方式
  | 'parking_payment.pay_type' // 停车支付方式
  | 'video_device_space.dev_group' //视频设备分组
  | 'video_device_space.dev_scene' //视频设备支持场景
  | 'video_security_event.event_type' //视频设备事件类型
  | 'file_mgr.file_classify' //文档类型
  | 'intrusion_alarm.event_level_id' //事件级别的下拉
  | 'middle_user.user_type' // 用户类型
  | 'platform.fire_alarm_reasons' //告警原因
  | 'storehouse.cfgscene' //仓库场景
  | 'storehouse.inboundtype' //入库类型
  | 'storehouse.outboundtype' //出库类型
  | 'enterprise.type' //企业类型
  | 'card.type' // 证件类型
  | 'education.type' // 学历类型
  | 'project.business.type' // 周边配置
  | 'project.type' //项目类型
  | 'energy.type' //能源类型

export type FetchConstantsParams = {
  constantsType: ConstantsParamsType
  parentId?: number | string
}

export type ConstantsType = {
  id: number
  code: string
  name: string
  nums: number
  imagePath: string
}
// 系统常量
export const fetchConstantsApi = (params: FetchConstantsParams) => {
  return GET<ConstantsType[]>('/platform/common/constants/list', params)
}

export type OperateType = {
  resName: string
  resCode: string
  resId: string
  sort: number
}

export type ResOperateType = {
  operate: OperateType[]
  tab: string[]
}
// 控件权限
export const fetchResOperateApi = (params: { resId: string }) => {
  return GET<ResOperateType>('/account/res/operate', params)
}

export interface ParkingOptionsType extends FetchOptionsType {
  nums: number
  imagePath: string
  parkingLotId: string
}
// 车场下拉
export const fetchParkingOptionsApi = (params: { projectIds: number[] }) => {
  return POST<ParkingOptionsType[]>('/platform/common/parking/list', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export type ParkCardPackageOptionsType = {
  id: number
  packageName: string
  packageCount: number
  packageCycle: number
  packageBase: number
  packagePrice: number
  maxNum: number
  minNum: number
}
export type FetchParkCardPackageOptionsParams = {
  parkingLotId: number
}
// 停车月卡套餐下拉
export const fetchParkCardPackageOptionsApi = (params: FetchParkCardPackageOptionsParams) => {
  return GET<ParkCardPackageOptionsType[]>('/platform/package/list', params)
}
// 被访者下拉
export type FetchIntervieweeOptionsParams = {
  orgId: number
  searchKey?: string
}
export type IntervieweeOptionsType = {
  id: number
  name: string
  type: number
  buildingName: string
  houseName: string
  mobile: string
}
export const fetchIntervieweeOptionsApi = (params: FetchIntervieweeOptionsParams) => {
  return GET<IntervieweeOptionsType[]>('/platform/common/interviewee/list', params)
}

// 根据厂商类型查询厂商
// 0:门禁,1:停车,2:安防,3:楼控,4:智能家居,5:银行,6:围栏,7:电信AEP,8:其他
export const fetchSuppliersBySupplierTypeApi = (params: { supplierType: number }) => {
  return GET<FetchOptionsType[]>('/platform/common/supplierList/getSuppliersBySupplierType', params)
}

// 获取菜单权限
export const checkMenuAuthApi = (params: { resCode: string }) => {
  return GET<boolean>('/account/res/checkMenu', params)
}

export type FloorTreeType = {
  projectId: number
  projectName: string
  projectCode: string
  children: {
    buildingId: number
    buildingName: string
    buildingCode: string
    children: {
      floorId: number
      floorCode: string
      floorName: string
      projectId: number
      buildingId: number
    }[]
  }[]
}
// 获取楼层结构树
export const getFloorTreeApi = (params: { projectId: number; areaCode?: string }) => {
  return GET<FloorTreeType>('/account/floor/getFloorTree', params)
}

export const queryDeviceRoomOptionsApi = (params: { projectId: number }) => {
  return GET<{ houseId: number; houseCode: string; houseName: string }[]>(
    '/account/house/equipmentRoom',
    params,
  )
}

export type ReqFloorDeviceTree = {
  projectId?: number
  /** 如背景音乐：background_music，智能照明：intelligent_lighting，详见数据库表：aiot-platform.product_category */
  productCategory: string
  subCategory?: string
  searchKey?: string
  productId?: number
}
export type ResFloorDeviceTree = {
  projectId: number
  dataId: string
  dataName: string
  parentId: number
  /** 节点数据类型：project，build，floor，device */
  dataType: string
  extra: any
  child: ResFloorDeviceTree[]
}

/** 获取（项目>楼栋>楼层）设备树 */
export const getFloorDeviceTreeApi = (params: ReqFloorDeviceTree) => {
  return GET<ResFloorDeviceTree[]>('/platform/device/getFloorDeviceTree', params)
}
