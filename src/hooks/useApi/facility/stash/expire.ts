/*
 * @Author: linqibin
 * @Date: 2023-08-08 14:41:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 16:28:32
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { StashExpire } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { useState } from 'react'

export function useExpireMaterialAllList() {
  const [expireMaterialAllList, setExpireMaterialAllList] = useState<
    StashExpire.ResExpireMaterialAllList[]
  >([])

  const [total, setTotal] = useState(0)

  const { run: getExpireMaterialAllList, loading } = useRequest(
    async (params: StashExpire.ReqExpireMaterialAllList) => {
      try {
        const res = await StashExpire.getExpireMaterialAllListApi(params)
        const { code, data } = res
        if (code === 200) {
          setExpireMaterialAllList(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    expireMaterialAllList,
    getExpireMaterialAllList,
    total,
    loading
  }
}

export function useExpireMaterialApi() {
  const [total, setTotal] = useState(0)
  const [expireMaterialPages, setExpireMaterialPages] = useState<
    StashExpire.ResExpireMaterialPages[]
  >([])

  const { run: getExpireMaterialPages, loading } = useRequest(
    async (params: StashExpire.ReqExpireMaterialPages & PageType) => {
      try {
        const res = await StashExpire.getExpireMaterialPagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setExpireMaterialPages(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const exportExpireMaterialList = useRequest(
    async (params: StashExpire.ReqExpireMaterialPages) => {
      try {
        const res = await (<any>StashExpire.exportExpireMaterialListApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    total,
    loading,
    expireMaterialPages,
    getExpireMaterialPages,
    exportExpireMaterialList,
  }
}
