/*
 * @Author: liuyue
 * @Date: 2022-04-21 19:23:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 15:13:08
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { SecurityStandard } from '@/api/community'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useStandardPageAPi() {
  const [firstList, setFirstList] = useState<any>([])
  const [secondList, setSecondList] = useState<any>([])
  const [lastList, setLastList] = useState<any>([])

  const { run: fetchStandardPage, loading } = useRequest(
    async (params: SecurityStandard.FetchStandardPageParams) => {
      try {
        const res: any = await SecurityStandard.fetchStandardPageApi(params)
        const { code, data } = res
        if (code === 200) {
          if (params.standLevel === 1) {
            setFirstList(
              data.map((item: any) => {
                return {
                  value: item.id,
                  label: item.standName,
                }
              }),
            )
          }
          if (params.standLevel === 2) {
            setSecondList(
              data.map((item: any) => {
                return {
                  value: parseInt(item.id, 10),
                  label: item.standName,
                }
              }),
            )
          }
          if (params.standLevel === 3) {
            setLastList(
              data.map((item: any) => {
                return {
                  id: item.id,
                  standDesc: item.standDesc,
                }
              }),
            )
          }
        }
      } catch (err) {}
    },
    { manual: true, loadingDelay: 300 }
  )

  return {
    firstList,
    secondList,
    lastList,
    setLastList,
    fetchStandardPage,
    loading
  }
}

export function useAddStandardAPi() {
  const { run: dispatchAddStandard, loading } = useRequest(
    async (params: SecurityStandard.AddStandardParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityStandard.dispatchAddStandardApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  return {
    dispatchAddStandard,
    loading
  }
}

export function useUpdataStandardAPi() {
  const { run: dispatchUpdataStandard, loading } = useRequest(
    async (params: SecurityStandard.UpdataStandardParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityStandard.dispatchUpdataStandardApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  return {
    dispatchUpdataStandard,
    loading
  }
}

export function useDeleteStandardApi() {
  const dispatchDeleteStandard = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await SecurityStandard.deleteStandardApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  return {
    dispatchDeleteStandard,
  }
}
