import { GET, POST } from '@/utils/request'

export type ResApprovalNode = {
  id: number
  approvalFlow: string
  approvalCode: string
}
/** 获取审批节点 */
export const getApprovalNodeApi = () => {
  return GET<ResApprovalNode[]>('/facility/assetapprover/getAssetApprover')
}

export type ReqApprovalPage = PageType & {
  approvalId: number
  queryParam?: string
}

export type ResApprovalPage = {
  id: number
  approvalCode: string
  /** 审批状态，0-发起,1-待审核,2-已通过,3-未通过 */
  approvalStatus: number
  deviceNumber: string
  deviceName: string
  label: string
  nodeType: number
  bussId: number
}

/** 分页查询审批列表 */
export const getApprovalPageApi = (params: ReqApprovalPage) => {
  return GET<{
    total: number
    records: ResApprovalPage[]
  }>('/facility/assetApproverBussEmpRel/getPage', params)
}

export type ReqApproval = {
  /** 审批项id，多个用逗号分隔 */
  ids: string
  /** 审批状态,0-发起,1-待审核,2-已通过,3-未通过 */
  approvalStatus: number
  /** 审批不通过的原因 */
  addRemarks?: string
}
/** 资产审批-批量 */
export const approvalApi = (params: ReqApproval) => {
  return POST('/facility/assetApproverBussEmpRel/approval', params)
}

export type ReqApprovalDetail = {
  /** 审批流编码 */
  approvalCode: string
  /** 审批流节点编码 */
  approvalNodeCode: string
  /** 资产或工单id */
  bussId: number
  /** 节点类型,1-资产,2-工单 */
  nodeType: number
}
export type ResApprovalDetail = {
  /** 设备台账基本信息变更记录 */
  baseInfoChangeRecordList: {
    approvalCode: string
    createId: number
    createTime: string
    deviceLedgerId: number
    deviceNumber: string
    field: string
    fieldName: string
    id: number
    newValue: string
    oldValue: string
    /** 类型 0：基本信息,1：拓展信息 */
    type: number
  }[]
  /** 设备资产信息 */
  assetDeviceLedgerVO: {
    approverName: string
    unApproverName: string
    approvalRemark: string
    assetImage: string
    imagePath: string
    assetPropertyName: string
    assetStatusId: number
    assetStatusName: string
    /** 审核状态，0-发起，1-待审核，2-已通过，3-未通过 */
    approvalStatus: number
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
    extendedInfoAttachmentList: {
      key: string
      name: string
      url: string
      type: number
    }[]
    id: number
    location: string
    modelNumber: string
    projectId: number
    projectName: string
    purchaseMode: string
    productDeviceList: {
      createBy: number
      createByName: string
      createTime: string
      deviceId: number
      deviceLedgerId: number
      deviceName: string
      deviceCode: string
      id: number
      tenantId: number
      updateBy: number
      updateByName: string
      updateTime: string
    }[]
    relatedSparePartsVOList: {
      id: number
      materialId: number
      materialCode: string
      materialClassification: number
      materialClassificationName: string
      materialName: string
      materialSpecs: string
      unitOfMeas: null
      unitName: string
      brand: string
      replaceCycle: string
      replaceCycleStr: string
      replaceCycleUnit: string
      demandQuantity: string
      isConsumables: number
    }[]
    remark: string
    space: string
    spaceName: string
    stopUseDate: string
    tenantId: number
    updateBy: number
    updateByName: string
    updateTime: string
  }
  relatedDeviceChangeRecordList: {
    approvalCode: string
    changeAction: string
    changeActionName: string
    createId: number
    createTime: string
    deviceCode: string
    deviceLedgerId: number
    deviceName: string
    deviceNumber: string
    id: number
  }[]
  relatedSparePartsChangeRecordList: {
    materialId: number
    materialCode: string
    materialName: string
    changeActionName: string
    replaceCycleBefore: string
    replaceCycleAfter: string
    demandQuantityBefore: number
    demandQuantityAfter: number
  }[]
}
/** 查看审批详情 */
export const getApprovalDetailApi = (params: ReqApprovalDetail) => {
  return POST<ResApprovalDetail>(
    '/facility/assetApprovalBussRel/queryAssetApprovalDeviceLedger',
    params,
  )
}
