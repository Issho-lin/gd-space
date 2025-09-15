/*
 * @Author: linqibin
 * @Date: 2023-02-27 15:32:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 16:34:13
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useState } from 'react'
import { Alarm } from '@/api/building'
import { useRequest } from 'ahooks'

export const alarmTypeOptions = [
  {
    value: 1,
    label: '提醒',
  },
  {
    value: 2,
    label: '一般',
  },
  {
    value: 3,
    label: '严重',
  },
  {
    value: 4,
    label: '紧急',
  },
  {
    value: 5,
    label: '未知',
  },
]

export function useAlarmApi() {
  const [total, setTotal] = useState(0)
  const [alarmList, setAlarmList] = useState<Alarm.AlarmListType[]>([])
  /** 查询告警列表 */
  const { run: fetchAlarmList, loading } = useRequest(async (params: Alarm.FetchAlarmListParams) => {
    try {
      const res = await Alarm.fetchAlarmListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setAlarmList(
          data.data.map((item) => ({
            ...item,
            gradeName: alarmTypeOptions.find(({ value }) => value === item.grade)?.label,
            operator: item.dealName
              ? item.dealName + (item.noticeTel ? `（${item.noticeTel}）` : '')
              : item.noticeTel || '',
          })),
        )
      }
    } catch (error) {}
  }, { manual: true })

  /** 消警 */
  const dispatchRemoveAlarm = useRequest(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await Alarm.removeAlarmApi(params)
        if (res.code === 200) {
          // message.success(res.message)
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return {
    total,
    alarmList,
    loading,
    fetchAlarmList,
    dispatchRemoveAlarm,
  }
}
