/*
 * @Author: linqibin
 * @Date: 2024-07-08 14:34:12
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-17 15:44:33
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqEnergyScenePages = PageType & {
  projectId: number
  searchKey?: string
}

export type ResEnergyScenePages = {
  sceneId: number
  sceneName: string
  tenantId: number
  projectId: number
  projectName: string
  sceneStatus: number
  sceneDesc: string
  creator: number
  modifier: number
  createTime: number
  updateTime: number
}

export const getEnergyScenePagesApi = (params: ReqEnergyScenePages) => {
  return GET<{
    total: number
    data: ResEnergyScenePages[]
  }>('/platform//energy/scene/page', params)
}

export type ITriggerList = {
  /** 1能耗模型，2 能耗类型 */
  triggerType: number
  /** 能源类型id */
  energyTypeId: number
  /**分项id */
  subItemId: number
  /** 触发方式：1数据对比，2用能损耗，3能耗定额 */
  triggerMode: number
  /** 数据对比-数据类型：1用量 */
  dataType: number
  /** 用能损耗-损耗类型：1用量耗损量,2用能耗损比例,3用能耗损量&用能耗损比例 */
  lossType: number
  /** 损耗量设置/定额比例超限设置/差值超限设置/等比策略-策略：between,>，<，>=，<=，=和!= */
  operator: string
  /** 耗量设置/定额比例超限设置/差值超限设置/等比策略-策略值：between，用逗号隔开，如“20,30”表示大于等于20小于30。 */
  operatorValue: string
  /** 损耗比例设置-策略：between,>，<，>=，<=，=和!= */
  lossOperator: string
  /** 损耗比例设置-策略值：between，用逗号隔开，如“20,30”表示大于等于20小于30。 */
  lossOperatorValue: string
  /** 数据对比-用量-统计周期 */
  statCycle: number
  /** 数据对比-用量-统计周期类型: 1 小时，2天，3周，4月 */
  statCycleType: number
  /** 用能损耗-统计周期：1自然周，2自然月，3自然年，4自定义 */
  lossStatCycle: number
  /** 用能损耗-统计周期-自定义值 */
  lossStatTime: string
  /** 用能损耗-统计周期-自定义值类型，1天，2周，3月 */
  lossStatTimeType: number
  /** 定额计划Id */
  quotaPlanId: number
  /** 定额-告警类型：1定额比例超限，2定额差值量超限 */
  quotaWarnType: number
  /** 定额-统计周期：1自然周，2自然月，3自然年，4计划终止时统计 */
  quotaStatCycle: number
}

export type IConditionList = {
  /** 限制类型：1设备，2时间 */
  conditionType: number
  /** 产品编码 */
  productCode: string
  /** 设备-触发类型 PROPERTY_TRIGGER：属性触发。STATUS_TRIGGER：状态触发 */
  deviceTriggerType: string
  /** 设备id */
  deviceId: string
  /** 设备名称 */
  deviceName: string
  /** 属性编码 */
  attrCode: string
  /** 属性名称 */
  attrName: string
  /** 属性条件 */
  attrCondition: string
  /** 属性值 */
  attrConditionValue: string
  /** 属性值名称 */
  attrValueName: string
  /** 设备-在线状态触发条件ON: 上线触发 OFF：下线触发 ALL: 上下线触发 */
  statusTrigger: string
  /** 时间-时间类型 1每天;2每周;3指定日期 */
  timeType: number
  /** 时间-每周时间，逗号分割 */
  timeWeek: string
  /** 时间-指定开始日期 yyyy-MM-dd */
  startDayTime: string
  /** 时间-指定结束日期 yyyy-MM-dd */
  endDayTime: string
  /** 时间-限制起始时间点 hh:mm:ss */
  limitStartTime: string
  /** 时间-限制结束时间点 hh:mm:ss */
  limitEndTime: string
}

export type IActiveDeviceList = {
  productCode: string
  deviceId: string
  deviceName: string
  deviceTriggerType: string
  attrCode: string
  attrName: string
  attrValue: string
  attrConditionValue: string
  serviceCode: string
  serviceName: string
  serviceInputParam: string
  serviceOutputParam: string
}

export type IActiveNoticeList = {
  /** 显示方式 1：弹窗; 2：站内信；3：短信，多个用逗号隔开 */
  displayMethod: string
  /** 告警等级: 5：危险:4：重要:3：次要、:2：警告:1：不确定 */
  grade: number
  /** 推送组织，逗号分割 */
  pushLevel: string
  /** 推送组织名称，逗号分割 */
  pushLevelName: string
  /** 是否生成工单，是：YES；否：NO */
  generateWorkOrder: string
  /** 工单类型编码:维修：WXGD000001 ;告警：GJGD000002；能耗异常工单：NHYCGD000003 */
  typeCode: string
  /** 工单完成是否自动消警，是：YES；否：NO */
  autoClearingAlarms: string
  /** 通知人 */
  notifyUserList: {
    /** 用户名id */
    userId: number
    /** 用户名名称 */
    userName: string
    /** 手机 */
    mobile: string
  }[]
}

export type ReqAddEnergyScene = {
  projectId: number
  projectName: string
  sceneName: string
  sceneDesc: string
  triggerList: ITriggerList[]
  conditionList: IConditionList[]
  activeDeviceList: IActiveDeviceList[]
  activeNoticeList: IActiveNoticeList[]
}
export const addEnergySceneApi = (params: ReqAddEnergyScene) => {
  return POST('/platform//energy/scene/add', params)
}

export type ReqUpdateEnergyScene = {
  /** 场景id */
  sceneId: number
} & ReqAddEnergyScene
export const updateEnergySceneApi = (params: ReqUpdateEnergyScene) => {
  return POST('/platform//energy/scene/update', params)
}

export type ReqUpdateEnergySceneStatus = {
  /** 场景id */
  sceneId: number
  /** 状态，0停用，1启用 */
  sceneStatus: number
}
export const updateEnergySceneStatusApi = (params: ReqUpdateEnergySceneStatus) => {
  return POST('/platform//energy/scene/update', params)
}

export const deleteEnergySceneApi = (params: { sceneId: number }) => {
  return POST('/platform//energy/scene/delete', params)
}

export const getEnergySceneDetailApi = (params: { sceneId: number }) => {
  return GET<ReqUpdateEnergyScene>('/platform//energy/scene/detail', params)
}

export type ReqEnergySceneRunLogPages = PageType & {
  projectId: number
  triggerStartTime?: string
  triggerEndTime?: string
}
export type ResEnergySceneRunLogPages = {
  id: number
  sceneId: number
  executeResult: string
  createTime: number
  triggerTime: number
}
export const getEnergySceneRunLogPagesApi = (params: ReqEnergySceneRunLogPages) => {
  return GET<{
    total: number
    data: ResEnergySceneRunLogPages[]
  }>('/platform/energy/scene/energySceneRunLogVOPage', params)
}

export type ResEnergySceneRunLogInfo = {
  id: number
  logId: number
  executeContent: string
  executeTitle: string
  executeResult: string
  executeTime: number
}

export const getEnergySceneRunLogInfoApi = (params: { logId: number }) => {
  return GET<ResEnergySceneRunLogInfo[]>('/platform/energy/scene/runDetail', params)
}

export type ReqEnergyExceptionList = PageType & {
  projectId: number
  anomalyStartTime?: string
  anomalyEndTime?: string
}
export type ResEnergyExceptionList = {
  alarmDesc: string
  /** 异常对象（0-能耗模版，1-能源类型） */
  anomalyObj: number
  anomalyTime: string
  /** 工单完成是否自动消警，是：YES；否：NO */
  autoClearingAlarms: string
  content: string
  createBy: string
  createTime: string
  energyTypeName: string
  id: number
  /** 异常等级（5：危险:4：重要:3：次要:2：警告:1：不确定） */
  level: number
  meterSpace: string
  modelName: string
  notifier: string
  objId: number
  operatingTime: string
  operator: string
  operatorId: string
  projectId: number
  projectName: string
  pushLevel: string
  remarks: string
  /** 手动消警原因（0-重复告警、1-已处理、2-轻微告警、3-其他） */
  removeAlarmReason: number
  reportValue: string
  /** 恢复状态（0-已恢复，1-未恢复） */
  status: number
  /** 异常类型（0-能源告警） */
  type: number
  updateBy: string
  updateTime: string
  wastageLow: string
  wastageUp: string
  workOrderId: number
  workOrderStatus: string
  businessCode: string
  sceneName: string
  imagePath: string
}
export const getEnergyExceptionListApi = (params: ReqEnergyExceptionList) => {
  return GET<{
    total: number
    data: ResEnergyExceptionList[]
  }>('/platform/energy/anomaly/page', params)
}

export type ReqRemoveEnergyAlarm = {
  id: number
  alarmDesc: string
  removeAlarmReason: string
  alarmReason?: string
}
export const removeEnergyAlarmApi = (params: ReqRemoveEnergyAlarm) => {
  return POST('/platform/energy/anomaly/removeAlarm', params)
}

export type ReqUpdateWorkOrderId = {
  id: number
  workOrderId: number
}
export const updateWorkOrderIdApi = (params: ReqUpdateWorkOrderId) => {
  return GET('/platform/energy/anomaly/updateWorkOrderId', params)
}

export type ReqEnergyExceptionWorkOrderDetail = {
  id: number
  typeCode?: string
}
export type ResEnergyExceptionWorkOrderDetail = {
  acceptTime: string
  acceptTimeLength: string
  anomalyTime: string
  content: string
  currentHandler: string
  energyTypeName: string
  fileList: {
    businessCode: string
    createTime: string
    creator: number
    fileName: string
    filePath: string
    id: number
    modifier: number
    updateTime: string
    workOrderHandledId: number
    workOrderId: number
  }[]
  handleDetailList: {
    handleAttachmentList: {
      businessCode: string
      createTime: string
      creator: number
      fileName: string
      filePath: string
      id: number
      modifier: number
      updateTime: string
      workOrderHandledId: number
      workOrderId: number
    }[]
    handleDesc: string
  }[]
  initiationTime: string
  initiatorName: string
  imagePath: string
  meterSpace: string
  modelName: string
  orderSource: number
  projectName: string
  workCode: string
  workOrderStatus: string
  workOrderType: string
  workFlowBusiness: {
    businessCode: string
    businessName: string
    choiceNextAssignee: number
    closed: boolean
    dispatchMode: number
    grabMode: number
    procInstId: string
    taskHandler: boolean
    taskId: string
  }
}
export const getEnergyExceptionWorkOrderDetailApi = (params: ReqEnergyExceptionWorkOrderDetail) => {
  return GET<ResEnergyExceptionWorkOrderDetail>(
    '/facility/workOrderPool/energySceneAnomalyWorkInfo',
    params,
  )
}

export type ReqCreateEnergyExceptionWorkOrder = {
  content: string
  meterSpace: string
  projectId: number
  projectName: string
  workLevel: number
  sceneName: string
  attachmentList?: { fileName: string; filePath: string }[]
}
export const createEnergyExceptionWorkOrderApi = (params: ReqCreateEnergyExceptionWorkOrder) => {
  return POST<number>('/facility/workOrderPool/saveEnergyAnomalyWorkOrder', params)
}
