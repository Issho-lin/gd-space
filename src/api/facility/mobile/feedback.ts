/*
 * @Author: linqibin
 * @Date: 2023-09-20 17:56:29
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 15:03:22
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqAppFeedbackPages = PageType & {
  content?: string
}

export type ResAppFeedbackPages = {
  id: string
  username: string
  content: string
  images: string
  contact: string
  createTime: string
}
export const getAppFeedbackPagesApi = (params: ReqAppFeedbackPages) => {
  return GET<{
    total: number
    records: ResAppFeedbackPages[]
  }>('/account/app/feedback/getPage', params)
}

export const deleteAppFeedbackApi = (params: { id: string }) => {
  return POST('/account/app/feedback/deleteFeedback', params)
}

export type ReqSubmitFeedback = {
  content: string
  contact: string
  filePaths: string[]
  username: string
  orgName: string
}
export const submitFeedbackApi = (params: ReqSubmitFeedback) => {
  return POST('/account/app/feedback/submitFeedback', params, 'json', {
    __NO_SURVEY__: true,
  })
}

export const exportFeedbackApi = () => {
  return GET('/account/app/feedback/exportFeedBack', {}, 'blob')
}
