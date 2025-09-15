/*
 * @Author: kongchao
 * @Date: 2022-04-18 17:33:04
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-07 15:12:51
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState } from 'react'
import { SecurityEvent } from '@/api/community'
import { useRequest } from 'ahooks'
export function useEventApi() {
  const [total, setTotal] = useState(0)
  const [eventList, setEventList] = useState([])
  const [eventDetail, setEventDetail] = useState<SecurityEvent.EventDetailType>()

  const { run: fetchEventList, loading } = useRequest(async (params: SecurityEvent.FetchEventParams) => {
    try {
      const res: any = await SecurityEvent.FetchEventApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setEventList(
          data.data.map((item: any) => ({
            ...item,
            key: item.id,
          })),
        )
      }
    } catch (err) {}
  }, { manual: true })

  const { runAsync: fetchEventDetail, loading: detailLoading } = useRequest(async (params: { id: number }) => {
    try {
      const res = await SecurityEvent.FetchEventDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setEventDetail(data)
        return data
      }
    } catch (err) {}
  }, { manual: true })

  const { run: dispatchHandleEvent, loading: handleLoading } = useRequest(
    async (params: SecurityEvent.HandleEventParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityEvent.handleEventApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  return {
    total,
    eventList,
    fetchEventList,
    eventDetail,
    fetchEventDetail,
    dispatchHandleEvent,
    loading,
    detailLoading,
    handleLoading
  }
}
