/*
 * @Author: linqibin
 * @Date: 2023-08-09 11:25:38
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-09 11:29:07
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { StashStockWarning } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { useState } from 'react'

export function useStashStockWarningApi() {
  const [stockWarningPages, setStockWarningPages] = useState<
    StashStockWarning.ResStockWarningPages[]
  >([])
  const [total, setTotal] = useState(0)
  const { run: getStockWarningPages, loading } = useRequest(
    async (params: StashStockWarning.ReqStockWarningPages & PageType) => {
      try {
        const res = await StashStockWarning.getStockWarningPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setStockWarningPages(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const exportStockWarning = useRequest(async (params: StashStockWarning.ReqStockWarningPages) => {
    try {
      const res = await (<any>StashStockWarning.exportStockWarningApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    stockWarningPages,
    total,
    getStockWarningPages,
    exportStockWarning,
    loading
  }
}
