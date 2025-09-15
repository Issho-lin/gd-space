/*
 * @Author: linqibin
 * @Date: 2024-01-18 16:19:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 11:07:41
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { ParkDevice } from '@/api/community'
import { useRequest } from 'ahooks'
import { useState } from 'react'

export function useParkDeviceApi() {
  const [total, setTotal] = useState(0)
  const [devicePages, setDevicePages] = useState<ParkDevice.ResParkingDevicePages[]>([])
  const { run: getParkingDevicePages, loading } = useRequest(async (params: ParkDevice.ReqParkingDevicePages) => {
    try {
      const res = await ParkDevice.getParkingDevicePagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setDevicePages(data.data)
        setTotal(data.total)
      }
    } catch (error) {}
  }, { manual: true })

  const { runAsync: remoteOpenGate, loading: openLoading } = useRequest(
    async (params: ParkDevice.ReqRemoteOpenGate, onSuccess?: VoidFunction) => {
      try {
        const res = await ParkDevice.remoteOpenGateApi(params)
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
    devicePages,
    getParkingDevicePages,
    remoteOpenGate,
    loading,
    openLoading
  }
}
