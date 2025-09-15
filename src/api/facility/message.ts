/**
 * 设备设施运维管理-我的消息
 */
import { GET } from '@/utils/request'

/**获取个人消息分页 */
export type ResMessage = {
  content: string
  id: number
  isRead: 1 | 0
  title: string
  workOrderId: number
  createTime: string
}
export const getUserMessagePagesApi = () => {
  return GET<ResMessage[]>('/sms/websiteNotify/list')
}
/**根据通知id修改已读状态 */
export const setUseReadApi = (id: number) => {
  return GET(`/sms/websiteNotify/readFlag/${id}`)
}
/**全部通知已读 */
export const setUserAllReadApi = () => {
  return GET('/sms/websiteNotify/allReadFlag')
}
