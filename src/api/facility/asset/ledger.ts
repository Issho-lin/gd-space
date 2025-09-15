/*
 * @Author: linqibin
 * @Date: 2023-06-13 16:53:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 16:56:28
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, POSTFORM } from '@/utils/request'

export type ResProductCategory = {
  categoryId: string
  categoryName: string
  subCategoryList: {
    categoryId: string
    categoryName: string
    subCategoryId: string
    subCategoryName: string
  }[]
}
/** 查询所有产品分类 */
export const getProductCategoryApi = () => {
  return GET<ResProductCategory[]>('/facility/asset/assetDeviceLedger/queryProductCategory')
}

export type ReqDeviceByCategoryAndProject = {
  projectId?: number
  categoryId: string
  subCategoryId?: string
  deviceLedgerId?: number
}
export type ResDevice = {
  id: number
  tenantId: number
  productId: number
  deviceId: string
  deviceName: string
  deviceCode: string
  deviceStatus: number
  runStatus: number
  lastOnlineTime: number
  creator: number
  modifier: number
  createTime: number
  updateTime: number
  projectId: number
  projectName: string
  isRelated: boolean
  assetLedgerRelatedId: number
}

/** 根据产品分类和项目信息查询所有设备 */
export const getDeviceByCategoryAndProjectApi = (params: ReqDeviceByCategoryAndProject) => {
  return POST<ResDevice[]>('/facility/asset/assetDeviceLedger/queryDeviceCategory', params, 'json', {
    __NO_SURVEY__: true,
  })
}

/** 根据设备台账id查询已关联的物联设备 */
export const getRelatedDeviceByLedgerIdApi = (params: { deviceLedgerId: number }) => {
  return GET<ResDevice[]>('/facility/asset/assetLedgerRelatedDevice/queryRelatedDevice', params)
}
export type ResSparePart = ResMaterialStock
/** 设备台账文件上传地址 */
export const AssetLedgerUploadUrl = '/facility/asset/assetDeviceLedger/upload'

export type ResAssetLedgerBaseInfo = {
  id: number
  deviceNumber: string
  deviceName: string
  classificationId: number
  classificationParentId: number
  classificationIdName: string
  assetStatusId: number
  assetStatusName: string
  auditStatus: number
  projectId: number
  projectName: string
  brandName: string
  brandId: string
  modelNumber: string
  cost: number
  purchaseMode: string
  space: string
  spaceName: string
  location: string
  assetImage: string
  imagePath: string
  extendedInfo: string
  extendedInfoAttachmentList: {
    key: string
    name: string
    url: string
    type: number
  }[]
  createBy: number
  createByName: string
  createTime: string
  updateBy: number
  updateByName: string
  updateTime: string
  tenantId: number
  stopUseDate: string
  remark: string
  extendRemark: string
  approverName: string
  productDeviceList: {
    id: number
    tenantId: number
    deviceLedgerId: number
    deviceId: number
    deviceName: string
    deviceCode: string
    productName: string
    createBy: number
    createTime: number
    updateBy: number
    createByName: string
    updateByName: string
    updateTime: number
    runStatus: number
    deviceStatus: number
    position: string
    assetLedgerRelatedId: number
  }[]
  classificationList: {
    id: number
    code: string
    children: ResAssetLedgerBaseInfo['classificationList']
  }[]
  // 关联备品备件列表
  relatedSparePartsVOList: {
    materialId: number
    materialCode: string
    materialName: string
    materialSpecs: string
    unitName: string
    replaceCycleStr: string
    demandQuantity: string
  }[]
}
/** 查询设备台账基本信息 */
export const getAssetLedgerBaseInfoApi = (params: { id: number }) => {
  return GET<ResAssetLedgerBaseInfo>('/facility/asset/assetDeviceLedger/queryBaseInfo', params)
}

export type ResAssetLedgerAdjustRecord = {
  baseInfoChangeRecordList: {
    id: number
    deviceLedgerId: number
    deviceNumber: string
    type: number
    field: string
    fieldName: string
    oldValue: string
    newValue: string
    approvalCode: string
    createId: number
    createTime: string
  }[]
  extendInfoChangeRecordList: ResAssetLedgerAdjustRecord['baseInfoChangeRecordList'][]
  relatedDeviceChangeRecordList: ResAssetLedgerAdjustRecord['baseInfoChangeRecordList'][]
  relatedSparePartsChangeRecordList: ResAssetLedgerAdjustRecord['baseInfoChangeRecordList'][]
}
/** 查询设备台账调整记录 */
export const getAssetLedgerAdjustRecordApi = (params: { id: string }) => {
  return GET<ResAssetLedgerAdjustRecord>(
    '/facility/asset/assetDeviceLedger/queryChangeRecord',
    params,
  )
}

export type ReqChangeAssetDeviceStatus = {
  assetStatusId: number
  assetStatusName: string
  id: number
  extendRemark?: string
  stopUseDate?: string
}
/** 修改设备状态 */
export const changeAssetDeviceStatusApi = (params: ReqChangeAssetDeviceStatus) => {
  return POST('/facility/asset/assetDeviceLedger/changeStatus', params)
}

export type ReqAddAssetLedger = {
  assetImage: string
  assetStatusId: number
  /** 审核状态，0-待审核，1-已通过，2-未通过 */
  auditStatus: number
  brandId: number
  classificationId: string
  cost: number
  deviceName: string
  deviceNumber: string
  /** 拓展信息（存json数组） */
  extendedInfo: string
  location: string
  modelNumber: string
  projectId: number
  projectName: string
  /** 购置方式，0-租赁，1-采购，2-内购 */
  purchaseMode: string
  relatedDeviceList: {
    deviceId: number
    deviceLedgerId: number
    deviceName: string
    deviceNumber: string
  }[]
  /**关联备品备件 */
  relatedSparePartsList: {
    materialId: number
    materialCode: string
    replaceCycle: number
    replaceCycleUnit: string
    demandQuantity: number
  }[]
  remark: string
  space: string
  stopUseDate: string
}
/** 新增设备台账 */
export const addAssetLedgerApi = (params: ReqAddAssetLedger) => {
  return POST('/facility/asset/assetDeviceLedger/save', params)
}

export type ReqUpdateAssetLedger = ReqAddAssetLedger & {
  id: number
}
/** 修改设备台账 */
export const updateAssetLedgerApi = (params: ReqUpdateAssetLedger) => {
  return POST('/facility/asset/assetDeviceLedger/update', params)
}

export type ReqAssetLedgerPage = PageType & {
  classificationId?: string
  assetStatusId?: number
  auditStatus?: number
  searchValue?: string
  projectId?: number
}
export type ResAssetLedgerPage = {
  id: number
  assetImage: string
  assetStatusId: number
  auditStatus: number
  brandId: number
  classificationId: string
  classificationName: string
  cost: number
  deviceName: string
  deviceNumber: string
  extendedInfo: string
  location: string
  modelNumber: string
  projectId: number
  projectName: string
  purchaseMode: string
  remark: string
  extendRemark: string
  space: string
  stopUseDate: string
  tenantId: number
}
/** 分页查询设备台账 */
export const getAssetLedgerPageApi = (params: ReqAssetLedgerPage) => {
  return GET<{
    total: number
    data: ResAssetLedgerPage[]
  }>('/facility/asset/assetDeviceLedger/page', params)
}

/** 根据id删除设备台账 */
export const deleteAssetLedgerApi = (params: { id: number }) => {
  return POST('/facility/asset/assetDeviceLedger/delete', params)
}

export type ReqDeleteRelatedDevice = {
  deviceId: number
  deviceLedgerId: number
}
/** 根据设备id或者台账id删除关联设备 */
export const deleteRelatedDeviceApi = (params: ReqDeleteRelatedDevice) => {
  return POST('/facility/asset/assetLedgerRelatedDevice/deleteRelatedDevice', params)
}

export type ReqExportLedger = {
  classificationId?: string
  assetStatusId?: number
  auditStatus?: number
  searchValue?: string
  projectId?: number
}
/** 导出设备台账数据 */
export const exportAssetLedgerApi = (params: ReqExportLedger) => {
  return GET('/facility/asset/assetDeviceLedger/exportExcel', params, 'blob')
}

export type ReqImport = {
  file: File
}
/** 导入设备台账数据 */
export const importAssetLedgerApi = (params: ReqImport) => {
  return POSTFORM('/facility/asset/assetDeviceLedger/importExcel', params, 'blob')
}

/** 下载设备台账导入模板 */
export const downloadAssetLedgerTemplateApi = () => {
  return GET('/facility/asset/assetDeviceLedger/importExcelTemplate', {}, 'blob')
}

export type ReqAssetLedgerList = {
  classificationId?: number
  projectId?: number
}
export type ResAssetLedgerList = {
  deviceName: string
  deviceNumber: string
  id: number
}
/** 查询设备台账 */
export const getAssetLedgerListApi = (params: ReqAssetLedgerList) => {
  return GET<ResAssetLedgerList[]>('/facility/asset/assetDeviceLedger/list', params)
}

export type ReqAssetWorkOrderListById = {
  deviceId: string
  projectId: number
  startTime?: string
  endTime?: string
}
export type ResAssetWorkOrderList = {
  id: number
  projectId: number
  projectName: string
  tenantId: number
  workCode: string
  typeCode: string
  typeName: string
  content: string
  initiator: number
  initiatorName: string
  repairArea: string
  addressDetail: string
  address: string
  orderSource: number
  source: number
  finishTime: string
  /** 工单状态，0:待处理、1:待审核、2:已办结、3:已关闭 */
  workStatus: number
  createTime: string
  createUser: string
  updateTime: string
  updateUser: string
  procInstId: string
  taskId: number
  currentHandler: string
  repairPerson: string
  initiationTime: string
  businessCode: string
  businessName: string
}

/**  */
export const getAssetWorkOrderListByIdApi = (params: ReqAssetWorkOrderListById) => {
  return POST<ResAssetWorkOrderList[]>(
    '/facility/workOrderPool/queryAssetWorkOrderListById',
    params,
  )
}

export type ReqMaterialStock = {
  classificationId?: number
  classificationIds?: number[]
  projectId?: number
  searchValue?: string
  storehouseId?: number
  isSpareParts?: number // 是否备品备件，0-否,1-是
}
export type ResMaterialStock = {
  brand: string
  classificationId: number
  classificationName: string
  createBy: string
  createByName: string
  createTime: string
  id: number
  isConsumables: number
  lockQty: number
  lowerThresholdLimit: number
  materialCode: string
  materialId: number
  materialName: string
  materialSpecs: string
  projectId: number
  salesUnitPrice: number
  stockAmount: number
  stockQty: number
  stockUnitPrice: number
  storeLocation: string
  storehouseId: number
  unitOfMeas: number
  updateBy: string
  updateByName: string
  updateTime: string
  upperThresholdLimit: number
  applyQty: number
  isSpareParts: number // 是否备品备件
  demandQuantity: number
  replaceCycle: number
  replaceCycleUnit: string
}
/** 查询 备品备件 物料库存信息 */
export const fetchMaterialStockApi = (params: ReqMaterialStock) => {
  return POST<ResMaterialStock[]>(
    '/facility/storehouse/storehouseStockInfo/stockInfoVoList',
    params,
    'json',
    { __NO_SURVEY__: true },
  )
}
