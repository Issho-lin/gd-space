/*
 * @Author: linqibin
 * @Date: 2024-01-18 11:28:35
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 15:21:44
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { GET } from '@/utils/request'

export interface ProductListParams extends PageType {
  searchKey?: string
}
export type ProductListType = {
  id: number
  projectCode: string
  productId: number
  productName: string
  productCode: string
  netWorkingMode: string
  networkingModeName: string
  belongSystem: string
  belongSystemName: string
  manufacturerId: string
  manufacturerName: string
  categoryId: string
  categoryName: string
  deviceNum: number
  createTime: string
  updateTime: string
}

export const fetchProductListApi = (params: ProductListParams) => {
  return GET<{
    total: number
    data: ProductListType[]
  }>('/dataprocess/fmProduct/queryPage', params)
}
