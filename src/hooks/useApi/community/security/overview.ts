/*
 * @Author: liuyue
 * @Date: 2022-04-20 10:34:31
 * @LastEditors: liuyue
 * @LastEditTime: 2022-04-21 16:57:54
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { SecurityOverview } from '@/api/community'
import { useCallback, useState } from 'react'

// 日统计信息
export function useDayStatisticAPi() {
  const [todayInfo, setTodayInfo] = useState<any>([])
  const [projectIds, setProjectIds] = useState<any>()
  const [alarmLists, setAlarmLists] = useState<any>([])

  const fetchDayStatistic = useCallback(async () => {
    try {
      const res: any = await SecurityOverview.fetchDayStatisticApi()
      const { code, data } = res
      if (code === 200) {
        setTodayInfo(data)
        setProjectIds(data.projectIds)
        setAlarmLists(data.videoEventRecordVO || [])
      }
    } catch (err) {}
  }, [])

  return {
    todayInfo,
    setTodayInfo,
    projectIds,
    fetchDayStatistic,
    alarmLists,
    setAlarmLists,
  }
}

// 视频事件统计
export function useVideoEventAPi() {
  const [videoEventData, setVideoEventData] = useState<any>([])

  const fetchVideoEvent = useCallback(async (params: SecurityOverview.FetchTypeParams) => {
    try {
      const res = await SecurityOverview.fetchVideoEventApi(params)
      const { code, data } = res
      if (code === 200) {
        setVideoEventData(data)
      }
    } catch (err) {}
  }, [])

  return {
    videoEventData,
    fetchVideoEvent,
  }
}

// 视频事件统计-饼图
export function useVideoEventCircleAPi() {
  const [videoEventCircleData, setVideoEventCircleData] = useState<any>([])

  const fetchVideoEventCircle = useCallback(async (params: SecurityOverview.FetchTypeParams) => {
    try {
      const res: any = await SecurityOverview.fetchVideoEventCircleApi(params)
      const { code, data } = res

      if (code === 200) {
        data.forEach((item: any) => {
          item.value = item.value || 0
        })
        setVideoEventCircleData(data)
      }
    } catch (err) {}
  }, [])

  return {
    videoEventCircleData,
    fetchVideoEventCircle,
  }
}

// 任务异常数量的统计
export function useJobExceptionAPi() {
  const [jobException, setJobException] = useState<any>([])

  const fetchJobException = useCallback(async (params: SecurityOverview.FetchTypeParams) => {
    try {
      const res: any = await SecurityOverview.fetchJobExceptionApi(params)
      const { code, data } = res

      if (code === 200) {
        const echartData = {
          xAxis:
            data?.exceptionFlow?.map((item: any) => {
              return item.xpos
            }) || [],
          yAxis:
            data?.exceptionFlow?.map((item: any) => {
              return item.flow || 0
            }) || [],
        }

        setJobException(echartData)
      }
    } catch (err) {}
  }, [])

  return {
    jobException,
    fetchJobException,
  }
}

// 巡更次数的统计
export function useJobPatrolCountAPi() {
  const [patrolCount, setPatrolCount] = useState<any>([])

  const fetchPatrolCount = useCallback(async (params: SecurityOverview.FetchTypeParams) => {
    try {
      const res: any = await SecurityOverview.fetchPatrolCountApi(params)
      const { code, data } = res
      if (code === 200) {
        const echartData = {
          xAxis:
            data?.numFlow?.map((item: any) => {
              return item.xpos
            }) || [],
          yAxis:
            data?.numFlow?.map((item: any) => {
              return item.flow || 0
            }) || [],
          pAxis:
            data?.rateFlow?.map((item: any) => {
              return !item.flow || item.flow === '--' ? 0 : parseFloat(item.flow.toString())
            }) || [],
        }

        setPatrolCount(echartData)
      }
    } catch (err) {}
  }, [])

  return {
    patrolCount,
    fetchPatrolCount,
  }
}
