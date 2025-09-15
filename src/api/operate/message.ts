import { GET, POST } from '@/utils/request'

export type MsgTypeListParams = PageType & {
  projectId?: number
  mesTypeName?: string
}
export type MsgTypeListType = {
  id: number
  tenantId: number
  projectId: number
  mesTypeCode: string
  mesTypeName: string
  mesTypeDesc: string
  /** 1-开，0-关 */
  isEnable: number
  updateTime: string
}
// 消息类型分页查询
export const fetchMsgTypeListApi = (params: MsgTypeListParams) => {
  return GET<{
    total: number
    records: MsgTypeListType[]
  }>('/operation/mesType/page', params)
}

export type AddMsgTypeParams = {
  projectId: number
  mesTypeName: string
  mesTypeDesc: string
  isEnable: string
}
// 新增消息类型
export const addMsgTypeApi = (params: AddMsgTypeParams) => {
  return POST('/operation/mesType/add', params)
}

export type UpdateMsgTypeParams = {
  id: number
  projectId: number
  mesTypeName: string
  mesTypeDesc: string
  isEnable: number
}
// 编辑消息类型,启用/禁用消息类型
export const updateMsgTypeApi = (params: UpdateMsgTypeParams) => {
  return POST('/operation/mesType/update', params)
}

// 删除消息类型
export const deleteMsgTypeApi = (params: { id: number }) => {
  return GET('/operation/mesType/delete', params)
}
