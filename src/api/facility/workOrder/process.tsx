import { GET, POST } from '@/utils/request'

export type ResEmployeeUser = {
  userId: number
  userName: string
  mobile: string
}

export const getEmployeeUserByIdApi = (params: { projectId: number }) => {
  return GET<ResEmployeeUser[]>('/account/gdUser/getEmployeeUserById', params)
}

export type ReqForwardUser = {
  projectId: number
  taskId?: string
  procInstId?: string
}
/** 获取转交人 */
export const getForwardUserByIdApi = (params: ReqForwardUser) => {
  return GET<ResEmployeeUser[]>('/workflow/procDefConfig/task/getTransferUsers', params)
}

export type ReqCompleteTask = {
  procInstId: string
  taskId: string
  /** 0转办；1通过；4驳回；5（关闭取消 */
  approveType: number
  businessId: number
  businessCode: string
  businessName: string
  nextTaskUserList: {
    userId: number
    userName: string
    userType: number
  }[]
  handleDesc: string
  operate: string
  turnAssignee?: string
  turnAssigneeName?: string
  handleAttachmentList?: {
    fileName: string
    filePath: string
  }[]
}
/** 工单执行流程 */
export const completeTaskApi = (params: ReqCompleteTask) => {
  return POST('/facility/workOrderFlow/completeTask', params)
}

export type ReqSaveFlowConfig = {
  id: number
  projectId: number
  /** 流程定义key，取值为工单类型的编码 */
  procDefKey: string
  /** 流程定义key，取值为工单类型的名称 */
  procDefName: string
  bpmnXML: string
  bpmnJson: string
  actConfigList: {
    /** 流程定义节点ID */
    actId: string
    /** 流程定义节点名称 */
    actName: string
    /** 流程定义节点类型，目前只保存userTask节点的信息，因此默认userTask即可 */
    actType: string
    /** 工单类型，取值同procDefKey */
    orderType: string
    /** 工单类型的业务状态编码 */
    businessCode: string
    /** 工单类型的业务状态名称 */
    businessName: string
    /** 未设置情况为-1；设置时目前只有一种，默认0即可 */
    dispatchType: number
    /** 是否在流程节点通过时提醒发起人：0-否；1-是 */
    notifyPromoter: number
    /** 是否在进入节点时提醒处理人：0-否；1-是 */
    notifyAssignee: number
    /**是否多实例模式，以及多实例的通过方式：0：否，1-或审，2-会审  */
    multiMode: number
    /** 是否由上一节点处理人选择处理人：0-否；1-是 */
    lastTaskChoiceAssignee: number
    /** 相邻节点处理人相同自动通过：0-否；1-是 */
    assigneeSamePass: number
    /** 处理人为空处理模式：0-不处理；1-通过；2-转办 */
    assigneeNullMode: number
    /** 处理人列表，包含1）流程正常处理人；2）处理人异常设置为处理人为空转办时的转办人：3）节点转交操作的转交人，通过operate_type字段区分。 */
    actUserList: {
      /** 流程定义节点ID */
      actId: number
      /** 处理人ID，当处理人为人员时是人员ID，当处理人是岗位时为岗位ID */
      userId: number
      /** 处理人类型：0-人员；1-岗位 */
      userType: number
      /** 处理人名称 */
      userName: string
      /** 操作类型：0-正常工单处理人；1-处理人异常时的转办人；2-转交操作里的转交人 */
      operateType: number
    }[]
    actNotifyConfigList: {
      /** 流程定义节点ID */
      actId: string
      /** 通知类型：1-进入节点时提醒处理人；2-流程节点通过时提醒发起人 */
      notifyType: number
      /** 消息类型：1-应用消息；2-短信；3-邮件 */
      msgType: number
      /** 消息模板ID */
      msgTemplateId: number
      /** 通知接收人列表 */
      actNotifyReceiverList: {
        /** 节点通知配置ID */
        actNotifyConfigId: number
        /** 接收人ID，当接收人为人员时是人员ID，当接收人是岗位时为岗位ID */
        receiverId: number
        /** 接收者类型：0-人员；1-岗位 */
        receiverType: number
        /** 接收者名称 */
        receiverName: string
      }[]
    }[]
  }[]
}
/** 保存/发布流程配置 */
export const saveFlowConfigApi = (params: ReqSaveFlowConfig) => {
  return POST('/workflow/procDefConfig/saveProcDef', params)
}

export type ReqFlowConfig = {
  projectId: number
  procDefKey: string
}
/** 获取流程配置信息 */
export const getFlowConfigApi = (params: ReqFlowConfig) => {
  return GET<ReqSaveFlowConfig>('/workflow/procDefConfig/getProcDef', params)
}
