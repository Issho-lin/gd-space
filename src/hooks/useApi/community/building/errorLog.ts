/*
 * @Author: liuyue
 * @Date: 2022-05-20 15:33:01
 * @LastEditors: liuyue
 * @LastEditTime: 2022-05-23 15:45:11
 * @Description: 异常日志
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { BuildingErrorLog } from '@/api/community'
import { useCallback, useState } from 'react'

// 异常数量统计
export function useErrorLogNumAPi() {
  const [errorLogNum, setErrorLogNum] = useState<any>()

  const fetchErrorLogNum = useCallback(async (params: BuildingErrorLog.FetchErrorLogNumParams) => {
    try {
      const res: any = await BuildingErrorLog.FetchErrorLogNum(params)
      const { code, data } = res
      if (code === 200) {
        setErrorLogNum({
          ...data,
          todayPieData: [
            { value: data.todaySlightExceptionNum || 0, name: '轻微' },
            { value: data.todayMidExceptionNum || 0, name: '中等' },
            { value: data.todaySeriousExceptionNum || 0, name: '严重' },
          ],
          thisMonthPieData: [
            { value: data.thisMonthSlightExceptionNum || 0, name: '轻微' },
            { value: data.thisMonthMidExceptionNum || 0, name: '中等' },
            { value: data.thisMonthSeriousExceptionNum || 0, name: '严重' },
          ],
        })
      }
    } catch (err) {}
  }, [])

  return {
    errorLogNum,
    fetchErrorLogNum,
  }
}

// 异常列表
export function useErrorLogPageAPi() {
  const [errorLogPage, setErrorLogPage] = useState<any>([])
  const [total, setTotal] = useState(0)

  const fetchErrorLogPage = useCallback(
    async (params: BuildingErrorLog.FetchErrorLogPageParams) => {
      try {
        const res: any = await BuildingErrorLog.FetchErrorLogPage(params)
        const { code, data } = res
        if (code === 200) {
          setErrorLogPage(data.data || [])
          setTotal(data.total)
        } else {
          setErrorLogPage([])
          setTotal(0)
        }
      } catch (err) {
        setErrorLogPage([])
        setTotal(0)
      }
    },
    [],
  )

  return {
    total,
    errorLogPage,
    fetchErrorLogPage,
  }
}
