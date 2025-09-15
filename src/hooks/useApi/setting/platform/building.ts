/*
 * @Author: linqibin
 * @Date: 2021-12-06 15:26:31
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-02 17:12:52
 * @Description: 楼栋数据api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Building } from '@/api/setting'
import { useRequest } from 'ahooks'

export function useBuildingApi() {
  const [buildingList, setBuildingList] = useState<Building.ListType[]>([])
  const [total, setTotal] = useState(0)
  const [buildingOptions, setBuildingOptions] = useState<OptionsType[]>([])
  const { run: fetchBuildingList, loading } = useRequest(async (params: Building.FetchListParams) => {
    try {
      const res = await Building.fetchBuildingListApi(params)
      const { code, data } = res
      if (code === 200) {
        setBuildingList(
          data.data.map((item) => ({
            ...item,
            key: item.buildingId,
          })),
        )
        setBuildingOptions(
          data.data.map((item) => ({
            value: item.buildingId,
            label: item.buildingName,
            code: item.buildingCode,
          })),
        )
        setTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })
  const { run: dispatchAddOrUpdateBuilding, loading: confirmLoading } = useRequest(
    async (params: Building.AddOrUpdateParams, config?: { onSuccess?: () => void }) => {
      try {
        let dispatch = Building.dispatchAddBuildingApi
        if (params.buildingId) {
          dispatch = Building.dispatchUpdateBuildingApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          config?.onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const dispatchDeleteBuilding = useCallback(
    async (params: Building.DeleteParams, config?: { onSuccess?: () => void }) => {
      try {
        const res = await Building.dispatchDeleteBuildingApi(params)
        const { code } = res
        if (code === 200) {
          config?.onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    buildingList,
    buildingOptions,
    total,
    loading,
    fetchBuildingList,
    dispatchAddOrUpdateBuilding,
    confirmLoading,
    dispatchDeleteBuilding,
  }
}
