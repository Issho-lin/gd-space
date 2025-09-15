/*
 * @Author: linqibin
 * @Date: 2024-05-14 11:24:20
 * @LastEditors: linqibin
 * @LastEditTime: 2024-05-15 15:30:53
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { EnergyHoliday } from '@/api/energy'
import { useRequest } from 'ahooks'
import { useMemo } from 'react'

export function useHolidayApi() {
  const {
    run: getHoliday,
    data: holidayMap,
    loading: holidayLoading,
  } = useRequest(
    async (params: { date: string }) => {
      const res = await EnergyHoliday.getHolidayApi(params)
      const map = new Map<string, EnergyHoliday.ResHoliday>()
      if (res.code === 200) {
        res.data.forEach((item) => {
          map.set(item.calendarTime, item)
        })
      }
      return map
    },
    { manual: true },
  )

  const { run: saveHoliday, loading: saveLoading } = useRequest(
    async (params: EnergyHoliday.ReqSaveHoliday[], onSuccess?: VoidFunction) => {
      const res = await EnergyHoliday.saveHolidayApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: syncHoliday, loading: syncLoading } = useRequest(
    async (params: { year: string }) => {
      const res = await EnergyHoliday.syncHolidayApi(params)
      if (res.code === 200) {
        getHoliday({ date: params.year })
      }
    },
    { manual: true },
  )

  const {
    run: getHolidayByTime,
    data: holidayListByTime,
    loading: loadingByTime,
  } = useRequest(
    async (params: EnergyHoliday.ReqHolidayByTime) => {
      const res = await EnergyHoliday.getHolidayByTimeApi(params)
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const timeHolidaySet = useMemo(() => {
    const set = new Set()
    holidayListByTime?.forEach((item) => {
      if (item.dateType === 2) {
        set.add(item.calendarTime)
      }
    })
    return set
  }, [holidayListByTime])

  const { run: getHolidayIsSync, data: syncInfo } = useRequest(
    async () => {
      const res = await EnergyHoliday.getHolidayIsSyncApi()
      if (res.code === 200) {
        return res.data
      }
      return null
    },
    { manual: true },
  )

  const { run: setHolidaySync, loading: setSyncLoading } = useRequest(
    async (params: { isSync: number }, onSuccess?: VoidFunction) => {
      const res = await EnergyHoliday.setHolidaySyncApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const {
    run: getLogPage,
    loading: logLoading,
    data: { total: logTotal = 0, data: logPages = [] } = {},
  } = useRequest(
    async (params: EnergyHoliday.ReqLogPages) => {
      const res = await EnergyHoliday.getLogPagesApi(params)
      if (res.code === 200 && res.data) {
        return { total: res.data.total, data: res.data.data ?? [] }
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  return {
    getHoliday,
    holidayMap,
    holidayLoading,
    saveHoliday,
    saveLoading,
    syncHoliday,
    syncLoading,
    getHolidayByTime,
    holidayListByTime,
    timeHolidaySet,
    loadingByTime,
    getHolidayIsSync,
    syncInfo,
    setHolidaySync,
    setSyncLoading,
    getLogPage,
    logLoading,
    logTotal,
    logPages,
  }
}
