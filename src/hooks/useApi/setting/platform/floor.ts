/*
 * @Author: liuyue
 * @Date: 2023-02-03 09:54:30
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-02 17:15:11
 * @Description: 楼层管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Floor } from '@/api/setting'
import { useRequest } from 'ahooks'

export function useFloorApi() {
  const [floorList, setFloorList] = useState<Floor.ListType[]>([])
  const [total, setTotal] = useState(0)

  const { run: fetchFloorList, loading } = useRequest(async (params: Floor.FetchListParams) => {
    try {
      const res = await Floor.fetchFloorListApi(params)
      const { code, data } = res
      if (code === 200) {
        setFloorList(data.data)
        setTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })

  const { run: dispatchAddOrUpdateFloor, loading: confirmLoading } = useRequest(
    async (params: Floor.UpdateOrAddParams, onSuccess?: () => void) => {
      try {
        let dispatch = Floor.dispatchAddFloorApi
        if (params.floorCode) {
          dispatch = Floor.dispatchUpdateFloorApi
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
  const dispatchDeleteFloor = useCallback(
    async (params: { floorId: number }, onSuccess?: () => void) => {
      try {
        const res = await Floor.dispatchDeleteFloorApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    floorList,
    total,
    fetchFloorList,
    dispatchAddOrUpdateFloor,
    dispatchDeleteFloor,
    loading,
    confirmLoading
  }
}
