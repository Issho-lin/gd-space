/*
 * @Author: linqibin
 * @Date: 2021-12-16 11:10:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 17:43:55
 * @Description: 开放平台厂商管理api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Supplier } from '@/api/open'
import { useRequest } from 'ahooks'

type ListType = Supplier.ListType & {
  authorizedProject: number[]
}

export function useSupplierApi() {
  const [supplierList, setSupplierList] = useState<ListType[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchSupplierList, loading } = useRequest(async (params: Supplier.FetchListParams) => {
    try {
      const res = await Supplier.fetchSupplierListApi(params)
      const { code, data } = res
      if (code === 200) {
        setSupplierList(
          data.data.map((item) => ({
            ...item,
            key: item.supplierId,
            authorizedProject: item.projectId?.split(',').map((id) => +id),
          })),
        )
        setTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })
  const { run: dispatchAddOrUpdateSupplier, loading: confirmLoading } = useRequest(
    async (params: Supplier.AddOrUpdateParams, onSuccess?: () => void) => {
      try {
        let dispatch = Supplier.dispatchAddSupplierApi
        if (params.supplierId) {
          dispatch = Supplier.dispatchUpdateSupplierApi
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
  const dispatchDeleteSupplier = useCallback(
    async (params: Supplier.DeleteParams, onSuccess?: () => void) => {
      try {
        const res = await Supplier.dispatchDeleteSupplierApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    total,
    supplierList,
    fetchSupplierList,
    dispatchAddOrUpdateSupplier,
    dispatchDeleteSupplier,
    loading,
    confirmLoading
  }
}
