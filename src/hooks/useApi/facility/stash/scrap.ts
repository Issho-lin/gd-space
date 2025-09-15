/*
 * @Author: linqibin
 * @Date: 2023-08-03 17:42:48
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-10 09:01:50
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { StashScrap } from '@/api/facility'
import { useRequest } from 'ahooks'

export function useStashScrapApi() {
  const [total, setTotal] = useState(0)
  const [scrapPages, setScrapPages] = useState<StashScrap.ResScrapPages[]>([])

  const { run: getScrapPages, loading } = useRequest(async (params: StashScrap.ReqScrapPages) => {
    try {
      const res = await StashScrap.getScrapPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setScrapPages(data.data)
      }
    } catch (error) {}
  }, { manual: true })
  /** 提交/暂存报废 */
  const postScrap = useRequest(
    async (params: StashScrap.ReqPostScrap, onSuccess?: VoidFunction) => {
      try {
        const res = await StashScrap.postScrapApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  /** 报废审核 */
  const postScrapApproval = useCallback(
    async (params: StashScrap.ReqScrapApproval, onSuccess?: VoidFunction) => {
      try {
        const res = await StashScrap.postScrapApprovalApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  /** 报废取消 */
  const postScrapCancel = useCallback(async (params: { id: number }, onSuccess?: VoidFunction) => {
    try {
      const res = await StashScrap.deleteScrapApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, [])

  const getIsInventory = useRequest(async (params: StashScrap.ReqIsInventory) => {
    try {
      const res = await StashScrap.getIsInventoryApi(params)
      const { code, data } = res
      if (code === 200) {
        return data
      }
    } catch (error) {}
  }, { manual: true })

  return {
    total,
    loading,
    scrapPages,
    getScrapPages,
    postScrap,
    postScrapApproval,
    postScrapCancel,
    getIsInventory,
  }
}
