/*
 * @Author: linqibin
 * @Date: 2022-01-05 18:19:07
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 08:53:30
 * @Description: 开放平台产品类型接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type AddOrUpdateCategoryParams = {
  categoryName: string
  categoryId?: string
  sort?: string
}

export const addProductCategoryApi = (params: AddOrUpdateCategoryParams) => {
  return POST('/platform/productCategory/addProductCategory', params)
}

export const updateProductCategoryApi = (params: AddOrUpdateCategoryParams) => {
  return POST('/platform/productCategory/updateProductCategory', params)
}

export const deleteProductCategoryApi = (params: { categoryId: string }) => {
  return POST('/platform/productCategory/deleteProductCategory', params)
}

export type FetchSubCategoryParams = {
  pageNum?: number
  pageSize?: number
  categoryId: string
  subCategoryName?: string
}

export type SubCategoryListType = {
  categoryId: string
  subCategoryId: string
  subCategoryName: string
  subCategoryImage: string
  subCategoryStatus: number
  createTime: string
  updateTime: string
  sort: number
}

export const fetchProductSubCategoryApi = (params: FetchSubCategoryParams) => {
  return GET<{
    total: number
    data: SubCategoryListType[]
  }>('/platform/productSubCategory/page', params)
}

export type AddOrUpdateSubCategoryParams = {
  categoryId: string
  subCategoryId: string
  subCategoryName: string
  subCategoryStatus?: number
}

export const addProductSubCategoryApi = (params: AddOrUpdateSubCategoryParams) => {
  return POST('/platform/productSubCategory/addProductSubCategory', params)
}

export const updateProductSubCategoryApi = (params: AddOrUpdateSubCategoryParams) => {
  return POST('/platform/productSubCategory/updateProductSubCategory', params)
}

export const deleteProductSubCategoryApi = (params: { subCategoryId: string }) => {
  return POST('/platform/productSubCategory/deleteProductSubCategory', params)
}

export type UpdateCategorySortParams = {
  categoryId: string
  sort: number
}
export const updateCategorySort = (params: UpdateCategorySortParams[]) => {
  return POST('/platform/productCategory/updateCategorySort', params)
}
