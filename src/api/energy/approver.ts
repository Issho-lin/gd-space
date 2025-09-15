import { GET, POST } from '@/utils/request'

export type ResApproverPages = {
  setId: number
  projectId: number
  /** 审批流程代码：PLAN_ADD:新增、PLAN_EDIT编辑、PLAN_DELETE删除 */
  approvalCode: string
  approvalName: string
  /** 启用状态：1 启用；0禁用 */
  enableStatus: number
  /** 节点处理方式,1-或审,2-会审 */
  handlingMethod: number
  handlingName: string
}

export const getApproverPagesApi = (params: { projectId: number }) => {
  return GET<ResApproverPages[]>('/platform/energy/approvalSetup/getList', params)
}

export type ReqUpdateStatus = {
  enableStatus: number
  setId: number
}
export const updateStatusApi = (params: ReqUpdateStatus) => {
  return POST('/platform/energy/approvalSetup/updateStatus', params)
}

export type ReqSetHandler = {
  approverDimension: number
  employeeId?: number
  employeeName?: string
  handlingMethod: number
  postId?: number
  postName?: string
  setId: number
}
export const setHandlerApi = (params: ReqSetHandler[]) => {
  return POST('/platform/energy/approvalSetupHandler/setHandler', params)
}

export type ResHandler = {
  setId: number
  employeeId: number
  employeeName: string
  postId: number
  postName: string
  approverDimension: number
  handlingMethod: number
}
export const getHandlerApi = (params: { setId: number }) => {
  return GET<ResHandler[]>('/platform/energy/approvalSetupHandler/queryBySetId', params)
}
