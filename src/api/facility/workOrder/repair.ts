/*
 * @Author: linqibin
 * @Date: 2023-07-07 10:23:56
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-26 14:44:23
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqRepairOrderStatis = {
  projectId?: number
}

export type ResRepairOrderStatis = {
  /** 维修工单总数 */
  totalNum: number
  /** 待接单 */
  waitAcceptNum: number
  /** 联系、上门 */
  contactNum: number
  /** 维修处理 */
  repairNum: number
  /** 完成确认 */
  finishCheckingNum: number
  /** 主管处理 */
  managerNum: number
  /** 已完成 */
  finishNum: number
  /** 已关闭 */
  closeNum: number
}
/** 维修工单统计 */
export const getRepairOrderStatisApi = (params: ReqRepairOrderStatis) => {
  return GET<ResRepairOrderStatis>('/facility/workOrderPool/repairOrderNum', params)
}

export type ReqAddRepairOrder = {
  projectId: number
  projectName: string
  tenantId: number
  repairArea: string
  addressDetail: string
  /** 起单来源，1:内部,2:客户 */
  orderSource: number
  /** 工单来源,0-web,1-app,2-小程序 */
  source: number
  repairTypeId: number
  repairTypeName: string
  deviceAddRequestList: {
    id: number
    deviceNumber: string
    deviceName: string
  }[]
  attachmentList: {
    fileName: string
    filePath: string
  }[]
}
/** 新增维修工单 */
export const addRepairOrderApi = (params: ReqAddRepairOrder) => {
  return POST('/facility/workOrderPool/saveRepairOrder', params)
}

/********************************维修种类设置****************************** */

export type ResRepairTypeTree = {
  id: number
  name: string
  sort: number
  /** 启用停用状态；0-停用，1-启用 */
  enableStatus: number
  childTree: ResRepairTypeTree[]
}
/** 获取维修种类树结构 */
export const getRepairTypeTreeApi = () => {
  return GET<ResRepairTypeTree[]>('/facility/workRepairType/getRepairTypeTree')
}

export type ResRepairTypeInfo = {
  id: number
  name: string
  manHour: number
  cost: number
  modifierName: string
  updateTime: number
  sort: number
}
/** 获取维修种类默认设置 */
export const getRepairTypeDefaultApi = (params: { id: number }) => {
  return GET<ResRepairTypeInfo>('/facility/workRepairType/getRepairTypeInfo', params)
}

export type ReqAddRepairType = {
  name: string
  manHour: number
  cost: number
  sort: number
  parentId?: number
}
/** 新增维修种类 */
export const addRepairTypeApi = (params: ReqAddRepairType) => {
  return POST('/facility/workRepairType/saveRepairType', params)
}

/** 编辑维修种类 */
export const editRepairTypeApi = (params: ReqAddRepairType & { id: number }) => {
  return POST('/facility/workRepairType/updateRepairType', params)
}

/** 删除维修种类 */
export const deleteRepairTypeApi = (params: { id: number }) => {
  return POST('/facility/workRepairType/deleteRepairType', params)
}

export type ReqEnableRepairType = {
  id: number
  enableStatus: number
}
/** 启用停用 */
export const enableRepairTypeApi = (params: ReqEnableRepairType) => {
  return POST('/facility/workRepairType/updateStatus', params)
}

export type ResUnRelatedProject = {
  projectId: number
  projectName: string
}
/** 查询待关联的项目列表 */
export const getUnRelatedProjectListApi = (params: { repairTypeId: number }) => {
  return GET<ResUnRelatedProject[]>('/facility/workRepairProject/getUnRelatedList', params)
}

export type ResRelatedProject = {
  id: number
  repairTypeId: number
  repairTypeName: string
  projectId: number
  projectName: string
  manHour: number
  cost: number
}

/** 查询已关联的项目列表 */
export const getRelatedProjectListApi = (params: { repairTypeId: number } & PageType) => {
  return GET<{
    total: number
    records: ResRelatedProject[]
  }>('/facility/workRepairProject/getRelatedList', params)
}

export type ReqRelatedProject = {
  repairTypeId: number
  repairTypeName: string
  projectJSON: string
  cost?: number
  manHour?: number
}
/** 关联项目 */
export const relatedProjectApi = (params: ReqRelatedProject) => {
  return POST('/facility/workRepairProject/addRepairProject', params)
}

export type ReqEditRelatedProject = {
  id: number
  manHour: number
  cost: number
}
/** 编辑关联项目 */
export const editRelatedProjectApi = (params: ReqEditRelatedProject) => {
  return POST('/facility/workRepairProject/updateRepairProject', params)
}

/** 取消关联项目 */
export const cancelRelatedProjectApi = (params: { id: number }) => {
  return POST('/facility/workRepairProject/deleteRelated', params)
}

export type ResRepairTypeList = {
  id: number
  name: string
  manHour: number
  cost: number
  sort: number
  /** 是否开放使用；0-不开放，1-开放 */
  isOpen: number
  childTree: ResRepairTypeList[]
}
/** 查询维修种类列表 */
export const getRepairTypeListApi = () => {
  return GET<ResRepairTypeList[]>('/facility/workRepairType/getRepairTypeList')
}

export type ReqPickUpMaterials = {
  workOrderId: number
  workOrderNumber: string
  projectId: number
  storehouseId: number
  materialsAddRequests: {
    applyQty: number
    materialId: number
    materialCode: string
    materialName: string
    unitOfMeas: string
  }
}
/** 维修领料 */
export const pickUpMaterialsApi = (params: ReqPickUpMaterials) => {
  return POST('/facility/workOrderPool/pickUpMaterials', params)
}

export type ResPickUpMaterialsRecord = {
  materialsRecordVOList: {
    id: number
    applicant: number
    applicantName: string
    applicantCode: string
    submissionTime: number
    /** 锁库标记（0-待锁库，1-锁库成功，2-已取消，3-已退回，4-待退回，5-拒绝退回） */
    lockFlag: number
    /** 是否显示退回操作（0-不显示，1-显示） */
    isBackFlag: number
    materialsVOList: {
      materialCode: string
      materialName: string
      materialSpecs: string
      unitOfMeas: string
      lockNum: number
      lockFlag: number
      recordId: number
      /** 当前状态（0-正常，1-已取消，2-已退回） */
      status: number
      id: number
    }[]
  }[]
}
/** 维修领料记录 */
export const getPickUpMaterialsRecordApi = (params: { id: number }) => {
  return GET<ResPickUpMaterialsRecord>('/facility/workOrderPool/pickUpMaterialsRecord', params)
}

export type ResRepairOrderDetail = {
  repairDetailsInfoVO: {
    id: number
    workCode: string
    businessCode: string
    businessName: string
    initiatorName: string
    initiatorMobile: string
    createTime: string
    projectId: number
    projectName: string
    orderSource: number
    currentHandler: string
  }
  repairContentVO: {
    repairTypeName: string
    repairAddress: string
    repairDes: string
    repairFile: {
      id: number
      workOrderId: number
      businessCode: string
      fileName: string
      filePath: string
      creator: number
      createTime: number
      modifier: number
      updateTime: number
    }[]
  }
  repairTypeList: {
    id: number
    name: string
    manHour: number
    showManHour: string
  }[]
  repairPersonList: {
    id: number
    workOrderId: number
    repairStaffId: number
    repairStaffName: string
    manHour: number
    showManHour: string
  }[]
  repairDeviceInfoVO: any
  repairDesInfoVO: {
    handleDesc: string
    workOrderFileList: {
      id: number
      fileName: string
      filePath: string
    }[]
  }
  workFlowBusiness: {
    closed: boolean
    taskHandler: boolean
    taskId: string
    choiceNextAssignee: number
    businessCode: string
    businessName: string
    procInstId: string
  }
  deviceInfoList: {
    id: string
    deviceName: string
    deviceCode: string
  }[]
  repairRecordList: {
    repairTypeList: ResRepairOrderDetail['repairTypeList']
    repairPersonList: ResRepairOrderDetail['repairPersonList']
    workOrderFileList: {
      id: number
      businessCode: string
      createTime: string
      creator: number
      fileName: string
      filePath: string
      workOrderHandledId: number
      workOrderId: number
    }[]
    handleDesc: string
  }[]
}

/** 维修工单详情 */
export const getRepairOrderDetailApi = (params: { id: number }) => {
  return GET<ResRepairOrderDetail>('/facility/workOrderPool/repairDetails', params)
}

export type ResRepairOrderHandle = {
  /** 维修类型 */
  workRepairCheckVO: {
    totalWorkHour: number
    repairTypeList: {
      id: number
      name: string
      manHour: number
      showManHour: string
    }[]
  }
  /** 维修人员 */
  workRepairCheckStaffRecordsVO: {
    realTotalWorkHour: number
    repairPersonList: {
      id: number
      workOrderId: number
      repairStaffId: number
      repairStaffName: string
      manHour: number
      showManHour: string
    }[]
  }
  /** 维修材料 */
  materialsRecordInfoVOList: {
    id: number
    materialName: string
    outboundNum: number
  }[]
}
/** 维修处理查询 */
export const getRepairOrderHandleListApi = (params: { id: number }) => {
  return GET<ResRepairOrderHandle>('/facility/workOrderPool/repairCheckDetails', params)
}

export type ReqRepairOrderHandle = {
  id: number
  repairTypeList: {
    id: number
    name: string
  }[]
  repairPersonList: {
    repairStaffId: number
    repairStaffName: string
    manHour: number
  }
  taskParam: {
    procInstId: string
    taskId: string
    /** 审批类型审批类型， 0转办 1通过  3不通过 4驳回 5取消 */
    approveType: number
    businessId: number
    handleDesc: string
    businessCode: string
    businessName: string
    operate: string
    nextTaskUserList: {
      userId: number
      userName: string
      /** 处理人类型：0-人员；1-岗位 */
      userType: number
    }[]
  }
}
/** 维修处理确认 */
export const repairOrderHandleApi = (params: ReqRepairOrderHandle) => {
  return POST('/facility/workOrderPool/repairCheck', params)
}

export type ReqContactCustomer = {
  id: number
  /** 上门确认标识，1：上门确认，2：电话确认 */
  checkFlag: number
  taskParam: ReqRepairOrderHandle['taskParam']
}
/** 联系客户上门 */
export const contactCustomerApi = (params: ReqContactCustomer) => {
  return POST('/facility/workOrderPool/orderCheckFlag', params)
}

export type ReqCancelPickUpMaterials = {
  id?: number
  recordIds?: number[]
  /** 取消退回标志，1:取消 2:退回 */
  cancelAndReturnFlag: number
}
/** 领料取消/退回 */
export const cancelPickUpMaterialsApi = (params: ReqCancelPickUpMaterials) => {
  return POST('/facility/workOrderPool/repairOrderCancelAndReturn', params)
}
