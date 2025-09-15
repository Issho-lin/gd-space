/*
 * @Author: linqibin
 * @Date: 2024-07-15 11:37:55
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-15 11:39:05
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type ResProductSubCategory = {
  categoryId: number
  categoryName: string
}

export const getAllProductSubCategoryApi = () => {
  return GET<ResProductSubCategory[]>('/platform/productSubCategory/getAllProductSubCategory')
}

export type ReqRcdevicePages = PageType & {
  productCategoryId: number
}
export type ResRcdevice = {
  id: number
  name: string
  templeteId: number
  templeteName: string
  thumb: string
  slaveUrl: string
  rules: string
  content: string
  httpjson: string
  edversion: number
  virvarJson: string
  productCategoryId: number
  productCategoryName: string
  previewPath: string
  createTime: string
  updateTime: string
}
export const getRcdevicePagesApi = (params: ReqRcdevicePages) => {
  return GET<{ total: number; data: ResRcdevice[] }>('/platform/rcdevice/page', params)
}
