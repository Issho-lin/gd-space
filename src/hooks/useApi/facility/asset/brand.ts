/*
 * @Author: linqibin
 * @Date: 2023-06-13 17:15:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 09:47:23
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { AssetBrand } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useAssetBrandApi() {
  /** 新增编辑资产品牌 */
  const addOrUpdateAssetBrand = useRequest(
    async (params: AssetBrand.ReqAddOrUpdateAssetBrand, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetBrand.addOrUpdateAssetBrandApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 删除资产品牌 */
  const deleteAssetBrand = useCallback(
    async (params: AssetBrand.ReqDeleteAssetBrand, onSuccess?: VoidFunction) => {
      try {
        const res = await AssetBrand.deleteAssetBrandApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  const [total, setTotal] = useState(0)
  const [assetBrandPages, setAssetBrandPages] = useState<AssetBrand.ResAssetBrandPage[]>([])
  /** 查询资产品牌-分页 */
  const { run: queryAssetBrandPage, loading } = useRequest(async (params: PageType) => {
    try {
      const res = await AssetBrand.queryAssetBrandPageApi(params)
      const { code, data } = res
      if (code === 200) {
        setAssetBrandPages(data.data)
        setTotal(data.total)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    addOrUpdateAssetBrand,
    deleteAssetBrand,
    queryAssetBrandPage,
    total,
    loading,
    assetBrandPages,
  }
}

export function useAssetBrandList() {
  const [assetBrandList, setAssetBrandList] = useState<OptionsType[]>([])
  /** 查询资产品牌-列表 */
  const queryAssetBrandList = useCallback(async () => {
    try {
      const res = await AssetBrand.queryAssetBrandListApi()
      const { code, data } = res
      if (code === 200) {
        setAssetBrandList(
          data.map((item) => ({
            label: item.brandName,
            value: item.id,
          })),
        )
      }
    } catch (error) {}
  }, [])
  return {
    assetBrandList,
    queryAssetBrandList,
  }
}
