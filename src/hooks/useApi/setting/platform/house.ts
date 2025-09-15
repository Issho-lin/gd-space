/*
 * @Author: linqibin
 * @Date: 2021-12-06 18:33:52
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-11 08:50:26
 * @Description: 房屋数据api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { House } from '@/api/setting'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useHouseApi() {
  const [total, setTotal] = useState(0)
  const [houseList, setHouseList] = useState<House.ListType[]>([])
  const [houseOptions, setHouseOptions] = useState<OptionsType[]>([])
  const { run: fetchHouseList, loading } = useRequest(async (params: House.FetchListParams) => {
    try {
      const res = await House.fetchHouseListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setHouseList(
          data.data.map((item) => ({
            ...item,
            key: item.houseId,
          })),
        )
        setHouseOptions(
          data.data.map((item) => ({
            value: item.houseId,
            label: item.houseName,
            code: item.houseCode,
          })),
        )
      }
    } catch (err) {}
  }, { manual: true })
  const { run: dispatchAddOrUpdateHouse, loading: confirmLoading } = useRequest(
    async (params: House.AddOrUpdateParams, config?: { onSuccess?: () => void }) => {
      try {
        let dispatch = House.dispatchAddHouseApi
        if (params.houseId) {
          dispatch = House.dispatchUpdateHouseApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          config?.onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  const dispatchDeleteHouse = useCallback(
    async (params: House.DeleteParams, config?: { onSuccess?: () => void }) => {
      try {
        const res = await House.dispatchDeleteHouseApi(params)
        const { code } = res
        if (code === 200) {
          config?.onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  const dispatchExportHouseExcelTemplate = useCallback(async () => {
    try {
      const res = await House.dispatchExportHouseExcelTemplateApi()
      if (res) {
        downloadExcel({
          data: res.data,
          fileName: '房屋数据.xls',
        })
      }
    } catch (err) {}
  }, [])

  return {
    total,
    houseList,
    houseOptions,
    fetchHouseList,
    dispatchAddOrUpdateHouse,
    dispatchDeleteHouse,
    dispatchExportHouseExcelTemplate,
    loading,
    confirmLoading
  }
}
