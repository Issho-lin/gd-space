/*
 * @Author: linqibin
 * @Date: 2023-08-07 09:43:30
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-08 15:30:43
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { StashDeadStock } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { useState } from 'react'

export function useDeadStockApi() {
  const [deadStockList, setDeadStockList] = useState<StashDeadStock.ResDeadStockPages[]>([])
  const [total, setTotal] = useState(0)

  const { run: getDeadStockList, loading } = useRequest(
    async (params: StashDeadStock.ReqDeadStockPages & PageType) => {
      try {
        const res = await StashDeadStock.getDeadStockPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setDeadStockList(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const exportDeadStockExcel = useRequest(async (params: StashDeadStock.ReqDeadStockPages) => {
    try {
      const res = await (<any>StashDeadStock.exportDeadStockExcelApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    deadStockList,
    getDeadStockList,
    exportDeadStockExcel,
    total,
    loading
  }
}
