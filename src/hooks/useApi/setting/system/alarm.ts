/*
 * @Author: liuyue
 * @Date: 2023-03-23 09:12:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 09:01:53
 * @Description: 告警类型api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Alarm } from '@/api/setting'
import { useRequest } from 'ahooks'

export function useAlarmTypeApi() {
  const [alarmTypeList, setAlarmTypeList] = useState([])
  const [total, setTotal] = useState(0)
  const { run: fetchAlarmTypeList, loading } = useRequest(async (params: Alarm.FetchListParams) => {
    try {
      const res: any = await Alarm.fetchAlarmTypeListApi(params)
      console.log(res)
      const { code, data } = res
      if (code === 200) {
        setAlarmTypeList(data.data)
        setTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })
  const { run: dispatchAddOrUpdateAlarmType, loading: confirmLoading } = useRequest(
    async (params: Alarm.AddOrUpdateParams, onSuccess?: () => void) => {
      try {
        let dispatch = Alarm.dispatchAddAlarmTypeApi
        if (params.id) {
          dispatch = Alarm.dispatchUpdateAlarmTypeApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  const dispatchDeleteAlarmType = useCallback(
    async (params: Alarm.DeleteParams, onSuccess?: () => void) => {
      try {
        const res = await Alarm.dispatchDeleteAlarmTypeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  const [alarmTypeOp, setAlarmTypeOp] = useState([])
  const fetchAlarmTypeOp = useCallback(async () => {
    try {
      const res: any = await Alarm.fetchAlarmTypeOpApi()
      console.log(res)
      const { code, data } = res
      if (code === 200) {
        setAlarmTypeOp(
          data.map((item: any) => {
            return {
              label: item.alarmType,
              value: item.id,
            }
          }),
        )
      }
    } catch (err) {}
  }, [])
  return {
    alarmTypeList,
    alarmTypeOp,
    total,
    fetchAlarmTypeList,
    dispatchAddOrUpdateAlarmType,
    dispatchDeleteAlarmType,
    fetchAlarmTypeOp,
    loading,
    confirmLoading
  }
}
