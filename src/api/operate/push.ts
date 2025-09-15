import { GET, POST } from '@/utils/request'

export type ReqPushProviderPages = PageType

export type ResPushProviderPages = {
  id: number
  /** 服务商类型：阿里云-aliyun，极光-jiguang */
  type: string
  name: string
  appSecret: string
  appKey: string
  /** 是否启用，0停用，1启用 */
  status: number
}

export const getPushProviderPagesApi = (params: ReqPushProviderPages) => {
  return GET<{
    total: number
    records: ResPushProviderPages[]
  }>('/sms/pushProvider/getPage', params)
}

export type ReqAddPushProvider = {
  name: string
  /** 服务商类型：阿里云-aliyun，极光-jiguang */
  type: string
  appKey: string
  appSecret: string
  /** 是否启用，0停用，1启用 */
  status: number
  remark: string
}

export const addPushProviderApi = (params: ReqAddPushProvider) => {
  return POST('/sms/pushProvider/addProvider', params)
}

export type ReqUpdatePushProvider = {
  id: number
  type: string
  name: string
  status: number
  remark: string
}
export const updatePushProviderApi = (params: ReqUpdatePushProvider) => {
  return POST('/sms/pushProvider/updateProvider', params)
}

export type ReqChangePushProviderStatus = {
  id: number
  status: number
}

export const changePushProviderStatusApi = (params: ReqChangePushProviderStatus) => {
  return POST('/sms/pushProvider/changeStatus', params)
}
