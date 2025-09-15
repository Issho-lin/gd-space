/*
 * @Author: linqibin
 * @Date: 2023-06-13 16:59:26
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-14 15:07:38
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqAddOrUpdateAssetBrand = {
  id?: number
  brandName: string
  brandGrade: number
}

/** 资产品牌-新增/编辑 */
export const addOrUpdateAssetBrandApi = (params: ReqAddOrUpdateAssetBrand) => {
  return POST('/facility/brandMgr/save', params)
}

export type ReqDeleteAssetBrand = {
  id: number
}
/** 资产品牌-删除 */
export const deleteAssetBrandApi = (params: ReqDeleteAssetBrand) => {
  return GET('/facility/brandMgr/delete', params)
}

export type ResAssetBrandPage = {
  id: number
  brandName: string
  brandGrade: number
  creator: number
  creatorName: string
  createTime: string
  modifierName: string
  modifier: number
  updateTime: string
}
/** 资产品牌-分页查询 */
export const queryAssetBrandPageApi = (params: PageType) => {
  return GET<{
    total: number
    data: ResAssetBrandPage[]
  }>('/facility/brandMgr/page', params)
}

export type ResAssetBrand = {
  id: number
  brandName: string
  brandGrade: number
}
/** 获取品牌列表 */
export const queryAssetBrandListApi = () => {
  return GET<ResAssetBrand[]>('/facility/brandMgr/list')
}
