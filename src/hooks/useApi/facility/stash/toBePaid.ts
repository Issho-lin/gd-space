/*
 * @Author: linqibin
 * @Date: 2023-08-14 10:35:14
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-14 10:40:59
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { StashToBePaid } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { useState } from 'react'

export function useToBePaidApi() {
  const [total, setTotal] = useState(0)
  const [borrowMaterialPages, setBorrowMaterialPages] = useState<
    StashToBePaid.ResBorrowMaterialPages[]
  >([])

  const { run: getBorrowMaterialPages, loading } = useRequest(
    async (params: StashToBePaid.ReqBorrowMaterialPages & PageType) => {
      try {
        const res = await StashToBePaid.getBorrowMaterialPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setBorrowMaterialPages(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const exportBorrowMaterial = useRequest(async (params: StashToBePaid.ReqBorrowMaterialPages) => {
    try {
      const res = await (<any>StashToBePaid.exportBorrowMaterialApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  const confirmBorrowMaterial = useRequest(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await StashToBePaid.confirmBorrowMaterialApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const remindBorrowMaterial = useRequest(
    async (params: { ids: number[] }, onSuccess?: VoidFunction) => {
      try {
        const res = await StashToBePaid.remindBorrowMaterialApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return {
    total,
    loading,
    borrowMaterialPages,
    getBorrowMaterialPages,
    exportBorrowMaterial,
    confirmBorrowMaterial,
    remindBorrowMaterial,
  }
}
