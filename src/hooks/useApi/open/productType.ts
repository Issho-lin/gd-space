/*
 * @Author: linqibin
 * @Date: 2022-01-05 18:39:15
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 17:48:10
 * @Description: 开放平台产品类型api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Common } from '@/api'
import { ProductType } from '@/api/open'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useProductTypeApi() {
  const [subCategoryList, setSubCategoryList] = useState<ProductType.SubCategoryListType[]>([])
  const [subCategoryTotal, setSubCategoryTotal] = useState(0)
  const [categoryList, setCategoryList] = useState<Common.CategoryOptionsType[]>([])

  const { runAsync: fetchProductCategoryList, loading: cateLoading } = useRequest(async () => {
    try {
      const res = await Common.fetchProductCategoryOptionsApi()
      const { code, data } = res
      if (code === 200) {
        setCategoryList(data)
      }
    } catch (error) {}
  }, { manual: true })
  const { run: fetchProductSubCategoryList, loading } = useRequest(
    async (params: ProductType.FetchSubCategoryParams) => {
      try {
        const res = await ProductType.fetchProductSubCategoryApi(params)
        const { code, data } = res
        if (code === 200) {
          setSubCategoryTotal(data.total)
          setSubCategoryList(
            data.data.map((item) => ({
              ...item,
              key: item.subCategoryId,
              status: item.subCategoryStatus,
            })),
          )
        }
      } catch (err) {}
    },
    { manual: true }
  )
  const dispatchAddOrUpdateProductCategory = useRequest(
    async (
      params: ProductType.AddOrUpdateCategoryParams & { isEdit?: boolean },
      onSuccess?: () => void,
    ) => {
      try {
        let dispatch = ProductType.addProductCategoryApi
        if (params.isEdit) {
          dispatch = ProductType.updateProductCategoryApi
          delete params.isEdit
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  const dispatchAddOrUpdateProductSubCategory = useRequest(
    async (
      params: ProductType.AddOrUpdateSubCategoryParams & { isEdit?: boolean },
      onSuccess?: () => void,
    ) => {
      try {
        let dispatch = ProductType.addProductSubCategoryApi
        if (params.isEdit) {
          dispatch = ProductType.updateProductSubCategoryApi
          delete params.isEdit
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  const dispatchDeleteProductCategory = useCallback(
    async (params: { categoryId: string }, onSuccess?: () => void) => {
      try {
        const res = await ProductType.deleteProductCategoryApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  const dispatchDeleteProductSubCategory = useCallback(
    async (params: { subCategoryId: string }, onSuccess?: () => void) => {
      try {
        const res = await ProductType.deleteProductSubCategoryApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  const dispatchUpdateCategorySort = useCallback(
    async (params: ProductType.UpdateCategorySortParams[], onSuccess?: () => void) => {
      try {
        const res = await ProductType.updateCategorySort(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    cateLoading,
    loading,
    categoryList,
    setCategoryList,
    fetchProductCategoryList,
    subCategoryList,
    subCategoryTotal,
    setSubCategoryList,
    fetchProductSubCategoryList,
    dispatchAddOrUpdateProductCategory,
    dispatchAddOrUpdateProductSubCategory,
    dispatchDeleteProductCategory,
    dispatchDeleteProductSubCategory,
    dispatchUpdateCategorySort,
  }
}
