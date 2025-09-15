/*
 * @Author: linqibin
 * @Date: 2022-03-10 09:41:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 09:55:52
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { ParkCar } from '@/api/community'
import { useRequest } from 'ahooks'

export function useParkCarApi() {
  const [carList, setCarList] = useState<ParkCar.CarListByUserType[]>([])

  const { runAsync: fetchCarList, loading } = useRequest(async (params: ParkCar.FetchCardByUserAndProjectParams) => {
    try {
      const res = await ParkCar.fetchCarListByUserAndProjectApi(params)
      const { code, data } = res
      if (code === 200) {
        setCarList(data)
        return data
      }
    } catch (err) {}
  }, { manual: true })

  const { runAsync: dispatchAddOrEditCar, loading: confirmLoading } = useRequest(
    async (params: ParkCar.AddOrEditCarParams, onSuccess?: () => void) => {
      try {
        let dispatch = ParkCar.addCarApi
        if (params.id) {
          dispatch = ParkCar.editCarApi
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

  const dispatchDeleteCar = useCallback(async (params: { id: number }, onSuccess?: () => void) => {
    try {
      const res = await ParkCar.deleteCarApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (err) {}
  }, [])

  return {
    fetchCarList,
    carList,
    dispatchAddOrEditCar,
    dispatchDeleteCar,
    loading,
    confirmLoading
  }
}
