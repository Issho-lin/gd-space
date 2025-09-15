/*
 * @Author: linqibin
 * @Date: 2023-08-17 09:04:36
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 10:54:32
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { StashBorrow } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useState } from 'react'

export function useMaterialBorrowApi() {
  const [total, setTotal] = useState(0)
  const [materialBorrowRecordPages, setMaterialBorrowRecordPages] = useState<
    StashBorrow.ResMaterialBorrowRecordPages[]
  >([])
  const { run: getMaterialBorrowRecordPages, loading } = useRequest(
    async (params: StashBorrow.ReqMaterialBorrowRecordPages) => {
      try {
        const res = await StashBorrow.getMaterialBorrowRecordPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setMaterialBorrowRecordPages(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const saveMaterialBorrowRecord = useRequest(
    async (params: StashBorrow.ReqSaveMaterialBorrowRecord, onSuccess?: VoidFunction) => {
      try {
        const res = await StashBorrow.saveMaterialBorrowRecordApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const approveMaterialBorrowRecord = useRequest(
    async (params: StashBorrow.ReqApproveMaterialBorrowRecord, onSuccess?: VoidFunction) => {
      try {
        const res = await StashBorrow.approveMaterialBorrowRecordApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const [materialStockList, setMaterialStockList] = useState<StashBorrow.ResMaterialStockList[]>([])
  const [materialStockTotal, setMaterialStockTotal] = useState(0)
  const { run: getMaterialStockList, loading: materialStockLoading } = useRequest(
    async (params: StashBorrow.ReqMaterialStockList & PageType) => {
      try {
        const res = await StashBorrow.getMaterialStockListApi(params)
        const { code, data } = res
        if (code === 200) {
          setMaterialStockList(data.data)
          setMaterialStockTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    total,
    loading,
    materialBorrowRecordPages,
    getMaterialBorrowRecordPages,
    saveMaterialBorrowRecord,
    approveMaterialBorrowRecord,
    materialStockList,
    materialStockTotal,
    getMaterialStockList,
    materialStockLoading
  }
}
