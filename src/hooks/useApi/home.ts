/*
 * @Author: linqibin
 * @Date: 2022-12-08 10:18:36
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-12 16:59:04
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Home } from '@/api'
import { useCallback, useMemo, useState } from 'react'
import { useResize } from '..'
// 告警相关
export function useAlarmApi() {
  // 告警统计
  const [alarmStatis, setAlarmStatis] = useState<Home.AlarmStatisType>({
    alarmCount: 0,
    pendingAlarmCount: 0,
    processedAlarmCount: 0,
    ignoredAlarmCount: 0,
    errorEventAlarmCount: 0,
    deviceFailureCount: 0,
  })
  const getAlarmStatis = useCallback(async () => {
    try {
      const res = await Home.getAlarmStatisApi()
      const { code, data } = res
      if (code === 200 && data) {
        setAlarmStatis(data)
      }
    } catch (err) {}
  }, [])
  // 告警列表
  const [alarmList, setAlarmList] = useState<Home.AlarmListType[]>([])
  const [projectIds, setProjectIds] = useState('')
  const getAlarmList = useCallback(async () => {
    try {
      const res = await Home.getAlarmListApi()
      const { code, data } = res
      if (code === 200) {
        setAlarmList(data.alarmManagementVOlist || [])
        setProjectIds(data.projectIds)
      }
    } catch (err) {}
  }, [])
  return {
    alarmStatis,
    setAlarmStatis,
    getAlarmStatis,
    alarmList,
    setAlarmList,
    getAlarmList,
    projectIds,
  }
}
// 导航相关
export function useResApi() {
  // 最近访问
  const [resLogList, setResLogList] = useState<Home.ResListType[]>([])
  const getResLogList = useCallback(async () => {
    try {
      const res = await Home.getResLogListApi()
      const { code, data } = res
      if (code === 200 && data) {
        setResLogList(data.slice(0, 7))
      }
    } catch (err) {}
  }, [])
  // 删除最近访问
  const deleteResLog = useCallback(async (params: { resId: string }, onSuccess?: () => void) => {
    try {
      const res = await Home.deleteResLogApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (err) {}
  }, [])
  //   获取快捷入口
  const [quickEntryList, setQuickEntryList] = useState<Home.ResListType[]>([])
  const getQuickEntryList = useCallback(async () => {
    try {
      const res = await Home.getQuickEntryListApi()
      const { code, data } = res
      if (code === 200) {
        setQuickEntryList(data || [])
      }
    } catch (err) {}
  }, [])
  // 添加快捷入口
  const dispatchAddQuickEntry = useCallback(
    async (params: Home.AddQuickEntryParams[], onSuccess?: () => void) => {
      try {
        const res = await Home.addQuickEntryApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  // 删除快捷入口
  const dispatchDelQuickEntry = useCallback(
    async (params: { entryId: string }, onSuccess?: () => void) => {
      try {
        const res = await Home.deleteQuickEntryApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    resLogList,
    getResLogList,
    deleteResLog,
    quickEntryList,
    getQuickEntryList,
    dispatchAddQuickEntry,
    dispatchDelQuickEntry,
  }
}
// 收入相关
export function useIncomeApi() {
  const [innerWidth] = useResize()
  // 收入统计
  const [income, setIncome] = useState<Home.SumCashAmountType>({
    cashAmount: 0,
    parkingAmount: 0,
    otherAmount: 0,
    accessFlow: 0,
    accessPeople: 0,
    parkRateStr: '0',
    otherRateStr: '0',
  })
  const incomeStatis = useMemo(() => {
    if (innerWidth <= 1366) {
      return [
        {
          label: '总收入(万)',
          value: (income.cashAmount / 10000).toFixed(2),
        },
        {
          label: '停车收入(万)',
          value: (income.parkingAmount / 10000).toFixed(2),
        },
        {
          label: '其它收入(万)',
          value: (income.otherAmount / 10000).toFixed(2),
        },
        {
          label: '门禁今日流量(次)',
          value: income.accessFlow,
        },
        {
          label: '门禁今日人数',
          value: income.accessPeople,
        },
      ]
    }
    return [
      {
        label: '总收入（万）',
        value: (income.cashAmount / 10000).toFixed(2),
      },
      {
        label: '停车收入（万）',
        value: (income.parkingAmount / 10000).toFixed(2),
      },
      {
        label: '其它收入（万）',
        value: (income.otherAmount / 10000).toFixed(2),
      },
      {
        label: '门禁今日流量（次）',
        value: income.accessFlow,
      },
      {
        label: '门禁今日人数',
        value: income.accessPeople,
      },
    ]
  }, [
    income.accessFlow,
    income.accessPeople,
    income.cashAmount,
    income.otherAmount,
    income.parkingAmount,
    innerWidth,
  ])
  const incomePercent = useMemo(() => {
    return [
      {
        name: '停车收入',
        value: income.parkingAmount,
      },
      {
        name: '其他收入',
        value: income.otherAmount,
      },
    ]
  }, [income.otherAmount, income.parkingAmount])
  const getSumCashAmount = useCallback(async () => {
    try {
      const res = await Home.getSumCashAmountApi()
      const { code, data } = res
      if (code === 200 && data) {
        setIncome(data)
      }
    } catch (err) {}
  }, [])
  return {
    incomeStatis,
    incomePercent,
    getSumCashAmount,
  }
}

// 设备相关
export function useDeviceApi() {
  const [deviceStatis, setDeviceStatis] = useState<Home.DeviceCountType>({
    total: 0,
    onLineRateStr: '--',
    offLineRateStr: '--',
    onLine: 0,
    offLine: 0,
    accessDeviceTotal: 0,
    parkingDeviceTotal: 0,
    videoDeviceTotal: 0,
    buildingDeviceTotal: 0,
  })
  const devicePercent = useMemo(() => {
    return [
      {
        name: '停车',
        value: deviceStatis.parkingDeviceTotal,
      },
      {
        name: '安防',
        value: deviceStatis.videoDeviceTotal,
      },
      {
        name: '门禁',
        value: deviceStatis.accessDeviceTotal,
      },
      {
        name: '楼控',
        value: deviceStatis.buildingDeviceTotal,
      },
    ]
  }, [
    deviceStatis.accessDeviceTotal,
    deviceStatis.buildingDeviceTotal,
    deviceStatis.parkingDeviceTotal,
    deviceStatis.videoDeviceTotal,
  ])
  const getDeviceCount = useCallback(async () => {
    try {
      const res = await Home.getDeviceCountApi()
      const { code, data } = res
      if (code === 200 && data) {
        setDeviceStatis(data)
      }
    } catch (err) {}
  }, [])
  return {
    deviceStatis,
    getDeviceCount,
    devicePercent,
  }
}
// 月卡临停统计
export function useRevenueApi() {
  const [revenue, setRevenue] = useState<Home.RevenueType>({
    tempFlow: [],
    cardFlow: [],
  })
  const revenueBar = useMemo(() => {
    return {
      xAxis: revenue.cardFlow.map((item) => item.payTime),
      tempYAxis: revenue.tempFlow.map((item) => item.cashAmount),
      cardYAxis: revenue.cardFlow.map((item) => item.cashAmount),
    }
  }, [revenue.cardFlow, revenue.tempFlow])
  const getRevenue = useCallback(async (params: { type: number }) => {
    try {
      const res = await Home.getRevenueApi(params)
      const { code, data } = res
      if (code === 200 && data) {
        setRevenue(data)
      }
    } catch (err) {}
  }, [])
  return {
    revenue,
    revenueBar,
    getRevenue,
  }
}
// 新闻
export function useNewsApi() {
  const [newsList, setNewsList] = useState<Home.NewsListType[]>([])
  const getNewsList = useCallback(async () => {
    try {
      const res = await Home.getNewsListApi()
      const { code, data } = res
      if (code === 200) {
        setNewsList(data || [])
      }
    } catch (err) {}
  }, [])
  return {
    newsList,
    getNewsList,
  }
}
