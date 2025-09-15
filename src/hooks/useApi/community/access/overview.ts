/*
 * @Author: linqibin
 * @Date: 2022-01-21 10:27:36
 * @LastEditors: linqibin
 * @LastEditTime: 2022-09-06 09:38:57
 * @Description: 门禁概览api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { AccessOverview } from '@/api/community'
import { useCallback, useMemo, useState } from 'react'
import { OpenModes } from '@/assets/define/const'

const formatCoord = (data: AccessOverview.FlowType[], day?: boolean) => {
  const yAxis: number[] = []
  const userNum: number[] = []
  const xAxis = data.map((item) => {
    if (!day || (!isNaN(+item.xpos) && +item.xpos <= new Date().getHours())) {
      yAxis.push(item.flow)
      userNum.push(item.userNum)
    }
    return item.xpos
  })
  return {
    xAxis,
    yAxis,
    userNum,
  }
}

export function useAccessOverviewApi() {
  const [dayStatis, setDayStatis] = useState<AccessOverview.DayStatisType>({
    deviceTotal: 0,
    dayFlowTotal: 0,
    peopleTotal: 0,
    tempTotal: 0,
    visitorTotal: 0,
  })
  const [openRecord, setOpenRecord] = useState<AccessOverview.DayOpenRecordType[]>([])
  const [projectIds, setProjectIds] = useState<string>()

  const [dayFlow, setDayFlow] = useState<AccessOverview.CoordType>({
    xAxis: [],
    yAxis: [],
    userNum: [],
  })

  const [accessFlow, setAccessFlow] = useState<AccessOverview.CoordType & { barWidth: number }>({
    xAxis: [],
    yAxis: [],
    userNum: [],
    barWidth: 0,
  })

  const [openModeFlow, setOpenModeFlow] = useState<AccessOverview.PieDataType[]>([])
  const [openSuccessRate, setOpenSuccessRate] = useState<string>('100%')

  const [peopleFlow, setPeopleFlow] = useState<{
    people: AccessOverview.PieDataType[]
    other: AccessOverview.PieDataType[]
  }>({
    people: [],
    other: [],
  })

  const toLocaleString = useCallback(
    (key: keyof AccessOverview.DayStatisType) => {
      return dayStatis?.[key]?.toLocaleString()
    },
    [dayStatis],
  )
  const statisData = useMemo(() => {
    return [
      {
        key: 1,
        label: '门禁总数',
        value: toLocaleString('deviceTotal'),
      },
      {
        key: 2,
        label: '今日总流量',
        value: toLocaleString('dayFlowTotal'),
      },
      {
        key: 3,
        label: '今日门禁使用人数',
        value: toLocaleString('peopleTotal'),
      },
      {
        key: 4,
        label: '今日访客总数',
        value: toLocaleString('visitorTotal'),
      },
      {
        key: 5,
        label: '今日到访人数',
        value: toLocaleString('tempTotal'),
      },
    ]
  }, [toLocaleString])
  const fetchDayStatistics = useCallback(async (reRecord: boolean = true) => {
    try {
      const res = await AccessOverview.fetchDayStatisticsApi()
      const { code, data } = res
      if (code === 200) {
        setDayStatis(data)
        if (reRecord) {
          setOpenRecord(data.dayOpenRecord)
          setProjectIds(data.projectIds)
        }
      }
    } catch (err) {}
  }, [])

  const fetchChartData = useCallback(async () => {
    try {
      const res = await AccessOverview.fetchChartDataApi()
      const { code, data } = res
      if (code === 200) {
        setDayFlow(formatCoord(data.dayFlow, true))
        if (!data.openModeFlow?.length) {
          setOpenModeFlow(
            OpenModes.map((item) => item.label).map((item) => ({
              name: item,
              value: 0,
            })),
          )
        } else {
          setOpenModeFlow(
            data.openModeFlow.map((item) => ({
              value: item.flow,
              name: item.xpos,
            })),
          )
        }
        setOpenSuccessRate(data.openSuccessRate)
        setPeopleFlow({
          people: data.peopleFlow.map((item) => ({
            value: item.flow,
            name: item.xpos,
          })),
          other: data.peopleOtherFlow.map((item) => ({
            value: item.flow,
            name: item.xpos + ' ',
          })),
        })
      }
    } catch (err) {}
  }, [])

  const fetchAccessFlow = useCallback(async (params: { type: number }) => {
    try {
      const res = await AccessOverview.fetchAccessFlowApi(params)
      const { code, data } = res
      if (code === 200) {
        setAccessFlow({
          ...formatCoord(data),
          barWidth: params.type === 1 ? 8 : 22,
        })
      }
    } catch (err) {}
  }, [])

  return {
    fetchDayStatistics,
    statisData,
    setDayStatis,
    openRecord,
    setOpenRecord,
    fetchChartData,
    dayFlow,
    openModeFlow,
    openSuccessRate,
    peopleFlow,
    projectIds,
    toLocaleString,
    fetchAccessFlow,
    accessFlow,
  }
}
