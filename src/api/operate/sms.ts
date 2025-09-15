import { GET, POST } from '@/utils/request'

export type ResSmsProviderList = {
  id: number
  /** 服务商类型，阿里推送-aliyun，极光推送-jiguang */
  type: string
  name: string
  smsCode: string
  appKey: string
  appSecret: string
  /** 是否启用，0停用，1启用 */
  status: number
  remark: string
  signature: string
}

/** 获取运营商列表 */
export const getSmsProviderListApi = () => {
  return GET<ResSmsProviderList[]>('/sms/smsProvider/getList')
}

export type ReqAddSmsProvider = {
  type: string
  name: string
  smsCode: string
  appKey: string
  appSecret: string
  /** 是否启用，0停用，1启用 */
  status: number
  remark: string
  signature: string
}
/** 添加服务商 */
export const addSmsProviderApi = (params: ReqAddSmsProvider) => {
  return POST('/sms/smsProvider/addSmsProvider', params)
}

export type ReqUpdateSmsProvider = ResSmsProviderList

/** 修改服务商 */
export const updateSmsProviderApi = (params: ReqUpdateSmsProvider) => {
  return POST('/sms/smsProvider/updateSmsProvider', params)
}

export type ReqChangeSmsProviderStatus = {
  id: number
  status: number
}
/** 修改服务商状态 */
export const changeSmsProviderStatusApi = (params: ReqChangeSmsProviderStatus) => {
  return POST('/sms/smsProvider/changeStatus', params)
}

/** 删除运营商 */
export const deleteSmsProviderApi = (params: { id: number }) => {
  return POST('/sms/smsProvider/deleteSmsProvider', params)
}

export type ReqSmsTemplatePages = PageType & {
  templateName?: string
  providerType: number
}

export type ResSmsTemplatePages = {
  id: number
  providerType: number
  /** 模板类型，0-短信验证码，1-通知短信，2-推广短信，3-国际/港澳台短信，7-数字短信 */
  templateType: number
  /** 审批状态，AUDIT_STATE_INIT-审核中，AUDIT_STATE_PASS-审核通过，AUDIT_STATE_NOT_PASS-审核未通过 */
  auditStatus: string
  templateCode: string
  templateName: string
  templateContent: string
  createTime: number
  reason: string
}
/** 分页查询短信模板 */
export const getSmsTemplatePagesApi = (params: ReqSmsTemplatePages) => {
  return GET<{
    total: number
    records: ResSmsTemplatePages[]
  }>('/sms/smsTemplate/getPage', params)
}

/** 同步短信模板 */
export const syncSmsTemplateApi = () => {
  return POST('/sms/smsTemplate/syncSmsTemplate')
}
