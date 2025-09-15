/*
 * @Author: linqibin
 * @Date: 2023-02-14 15:19:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-13 14:44:47
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Flow } from '@/api/integration'
import { useRequest } from 'ahooks'

export type ChartType = {
  xAxis: string[]
  yAxis: number[]
}
export function useDeviceFlowApi() {
  const [deviceFlow, setDeviceFlow] = useState<{ value: number; name: string }[]>([])
  const fetchDeviceFlow = useCallback(async (params: { type: number; projectId?: number }) => {
    try {
      const res = await Flow.fetchDeviceFlowApi(params)
      const { code, data } = res
      if (code === 200) {
        setDeviceFlow(
          data.map((item) => ({
            name: item.name,
            value: item.num,
          })),
        )
      }
    } catch (error) {}
  }, [])
  return {
    deviceFlow,
    fetchDeviceFlow,
  }
}

export function useCurrentFlowApi() {
  const [curFlow, setCurFlow] = useState<ChartType>({
    xAxis: [],
    yAxis: [],
  })
  const fetchCurrentFlow = useCallback(async (params?: { projectId?: number }) => {
    try {
      const res = await Flow.fetchCurrentFlowApi(params)
      const { code, data } = res
      if (code === 200) {
        setCurFlow({
          xAxis: data.inFlow.map((item) => item.xpos),
          yAxis: data.inFlow.map((item) => item.flow),
        })
      }
    } catch (error) {}
  }, [])
  return {
    curFlow,
    fetchCurrentFlow,
  }
}

export function useHistoryFlowApi() {
  const [historyFlow, setHistoryFlow] = useState<ChartType>({
    xAxis: [],
    yAxis: [],
  })
  const fetchHistoryFlow = useCallback(async (params: { type: number; projectId?: number }) => {
    try {
      const res = await Flow.fetchHistoryFlowApi(params)
      const { code, data } = res
      if (code === 200) {
        setHistoryFlow({
          xAxis: data.passengerFlow.map((item) => item.inOutTime),
          yAxis: data.passengerFlow.map((item) => item.flow),
        })
      }
    } catch (error) {}
  }, [])
  return {
    historyFlow,
    fetchHistoryFlow,
  }
}

export function useFlowStatisApi() {
  const [flowStatis, setFlowStatis] = useState<ChartType>({
    xAxis: [],
    yAxis: [],
  })
  const fetchFlowStatis = useCallback(
    async (params: { type: number; siteName: string; projectId?: number }) => {
      try {
        const res = await Flow.fetchFlowStatisApi(params)
        const { code, data } = res
        if (code === 200) {
          setFlowStatis({
            xAxis: data.inFlow.map((item) => item.xpos),
            yAxis: data.inFlow.map((item) => item.flow),
          })
        }
      } catch (error) {}
    },
    [],
  )
  return {
    flowStatis,
    fetchFlowStatis,
  }
}

export function useAreaApi() {
  const [areaList, setAreaList] = useState<OptionsType[]>([])
  const fetchAreaList = useCallback(async (params?: { projectId?: number }) => {
    try {
      const res = await Flow.fetchAreaListApi(params)
      if (res.code === 200) {
        setAreaList(
          res.data.map((item) => ({
            value: item.deviceCode,
            label: item.deviceName,
          })),
        )
      }
    } catch (error) {}
  }, [])
  return {
    areaList,
    fetchAreaList,
  }
}

export function useDeviceApi() {
  const [total, setTotal] = useState(0)
  const [devicePages, setDevicePages] = useState<Flow.ResDevicePages[]>([])
  const { run: getDevicePages, loading } = useRequest(
    async (params: Flow.ReqDevicePage) => {
      try {
        const res = await Flow.getDevicePageApi(params)
        const { code, data } = res
        if (code === 200) {
          setDevicePages(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    total,
    devicePages,
    getDevicePages,
    loading,
  }
}

export function useTodayTomorrowFlowApi() {
  const [data, setData] = useState<Flow.ResTodayTomorrowFlow>({ today: 0, tomorrow: 0 })
  const getTodayTomorrowPassengerFlow = useCallback(async (params?: { projectId?: number }) => {
    try {
      const res = await Flow.getTodayTomorrowPassengerFlowApi(params)
      const { code } = res
      if (code === 200 && res.data) {
        setData(res.data)
      }
    } catch (error) {}
  }, [])

  return {
    getTodayTomorrowPassengerFlow,
    data,
  }
}

export function useParamsConfigApi() {
  const {
    run: getPassengerConfigPages,
    loading,
    data: { data: configPages, total } = { data: [], total: 0 },
  } = useRequest(
    async (params: Flow.ReqPassengerConfigPages) => {
      const res = await Flow.getPassengerConfigPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )

  const {
    run: getPassengerConfigDevicePages,
    loading: devLoading,
    data: { data: devicePages, total: devTotal } = { data: [], total: 0 },
  } = useRequest(
    async (params: Flow.ReqPassengerConfigPages) => {
      const res = await Flow.getPassengerConfigDevicePagesApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )

  const dispatchAddPassengerConfig = useRequest(
    async (params: Flow.ReqAddPassengerConfig, onSuccess?: VoidFunction) => {
      const res = await Flow.addPassengerConfigApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const dispatchUpdatePassengerConfig = useRequest(
    async (params: Flow.ReqUpdatePassengerConfig, onSuccess?: VoidFunction) => {
      const res = await Flow.updatePassengerConfigApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const dispatchDeletePassengerConfig = useRequest(
    async (params: Flow.ReqDeletePassengerConfig, onSuccess?: VoidFunction) => {
      const res = await Flow.deletePassengerConfigApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  return {
    getPassengerConfigPages,
    total,
    configPages,
    loading,
    getPassengerConfigDevicePages,
    devicePages,
    devLoading,
    devTotal,
    dispatchAddPassengerConfig,
    dispatchUpdatePassengerConfig,
    dispatchDeletePassengerConfig,
  }
}
