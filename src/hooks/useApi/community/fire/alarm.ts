/*
 * @Author: linqibin
 * @Date: 2022-12-20 09:34:39
 * @LastEditors: liuyue
 * @LastEditTime: 2022-12-22 10:12:17
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { useCallback, useState } from 'react'
import { FireAlarm } from '@/api/community'
import { useRequest } from 'ahooks'

export function useFireAlarmListApi() {
  /**
   * 告警列表
   */
  const [total, setTotal] = useState(0)
  const [alarmList, setAlarmList] = useState<FireAlarm.alarmListParams[]>([])
  const { run: fetchFireAlarmList, loading } = useRequest(async (params) => {
    try {
      const res = await FireAlarm.fetchFireAlarmListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setAlarmList(data.data)
      }
    } catch (err) {}
  }, { manual: true })
  return {
    total,
    alarmList,
    fetchFireAlarmList,
    loading
  }
}

export function useFireAlarmDetailApi() {
  /**
   * 告警详情
   */
  const [alarmDetail, setAlarmDetail] = useState([])
  const fetchFireAlarmDetail = useCallback(async (params) => {
    try {
      const res: any = await FireAlarm.fetchFireAlarmDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setAlarmDetail(data)
      }
    } catch (err) {}
  }, [])
  return {
    alarmDetail,
    fetchFireAlarmDetail,
  }
}
