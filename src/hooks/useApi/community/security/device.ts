/*
 * @Author: kongchao
 * @Date: 2022-04-07 14:57:53
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-27 09:14:36
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { SecurityDevice } from '@/api/community'
import { useRequest } from 'ahooks'
import { useCallback, useEffect, useState } from 'react'

export function useSecurityDeviceApi() {
  const [statistic, setStatistic] = useState<SecurityDevice.DeviceStatisType>({
    total: 0,
    onLine: 0,
    offLine: 0,
    publicAreaEquipment: 0,
  })
  const [total, setTotal] = useState(0)
  const [deviceList, setDeviceList] = useState<SecurityDevice.ListType[]>([])
  const fetchDeviceStatistic = useCallback(async () => {
    try {
      const res: any = await SecurityDevice.fetchDeviceStatisticApi()
      const { code, data } = res
      if (code === 200) {
        setStatistic(data)
      }
    } catch (err) {}
  }, [])
  const { run: fetchDeviceList, loading } = useRequest(
    async (params: SecurityDevice.videoListParams) => {
      try {
        const res: any = await SecurityDevice.videoDeviceListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setDeviceList(
            data.data.map((item: any) => ({
              ...item,
              key: item.id,
              bindStatus: !!item.spaceName ? 1 : 0,
              // devSceneName: item.devSceneName?.replaceAll(',', '/') || '--'
            })),
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )

  return {
    total,
    deviceList,
    fetchDeviceList,
    fetchDeviceStatistic,
    statistic,
    loading,
  }
}

export function useAddDeviceApi() {
  const { run: dispatchAddDevice, loading } = useRequest(
    async (params: SecurityDevice.SaveOrUpdateDeviceParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityDevice.saveDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )

  return {
    dispatchAddDevice,
    loading,
  }
}

export function useUpdateDeviceApi() {
  const { run: dispatchUpdateDevice, loading } = useRequest(
    async (params: SecurityDevice.SaveOrUpdateDeviceParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityDevice.updateDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  return {
    dispatchUpdateDevice,
    loading,
  }
}

export function useDeleteDeviceApi() {
  const dispatchDeleteDevice = useCallback(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await SecurityDevice.releaseDeviceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  return {
    dispatchDeleteDevice,
  }
}

export function useDevStatApi(projectIds?: string, subCategoryId = 'video_monitoring') {
  const { run: getDevStatist, data } = useRequest(
    async (params: SecurityDevice.ReqDevStatist) => {
      const res = await SecurityDevice.getDevStatistApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )

  useEffect(() => {
    getDevStatist({ projectIds, subCategoryId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectIds, subCategoryId])

  return { data, getDevStatist }
}
