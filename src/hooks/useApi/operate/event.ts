/*
 * @Author: liuyue
 * @Date: 2023-04-23 11:31:07
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 17:50:00
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Event } from '@/api/operate'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { useState } from 'react'

export function useEventApi() {
  const [total, setTotal] = useState(0)
  const [eventList, setEventList] = useState<any[]>([])
  // 列表
  const { run: fetchEventList, loading } = useRequest(async (params: Event.eventPageParams) => {
    try {
      const res: any = await Event.fetchEventPageApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setEventList(data.data)
      }
    } catch (error) {}
  }, { manual: true })

  // 导出
  const exportEvent = useRequest(async (params: Event.exportEventParams) => {
    try {
      const res: any = await Event.exportEventApi(params)
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  // 批量处理
  const handleEvent = useRequest(async (params: Event.handleEventParams, sucess: () => void) => {
    try {
      const res: any = await Event.handleEventApi(params)
      const { code } = res
      if (code === 200) {
        sucess?.()
      }
    } catch (error) {}
  }, { manual: true })

  // 转发工单
  const forwardWork = useRequest(async (params: Event.forwardWorkParams, sucess: () => void) => {
    try {
      const res: any = await Event.forwardWorkApi(params)
      const { code } = res
      if (code === 200) {
        sucess?.()
      }
    } catch (error) {}
  }, { manual: true })

  // 消息通知
  const [messageTotal, setmessageTotal] = useState(0)
  const [messageList, setMessageList] = useState([])
  const { run: fetchMessageList, loading: messageLoading } = useRequest(async (params: Event.messageDetailParams) => {
    try {
      const res: any = await Event.fetchMessageDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setmessageTotal(data.total)
        setMessageList(data.data)
      }
    } catch (error) {}
  }, { manual: true })

  // 设备执行
  const [executeTotal, setExecuteTotal] = useState(0)
  const [executeList, setExecuteList] = useState([])
  const { run: fetchExecuteList, loading: executeLoading } = useRequest(async (params: Event.messageDetailParams) => {
    try {
      const res: any = await Event.executeEventPageApi(params)
      const { code, data } = res
      if (code === 200) {
        setExecuteTotal(data.total)
        setExecuteList(data.data)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    total,
    eventList,
    loading,
    fetchEventList,
    exportEvent,
    handleEvent,
    forwardWork,
    messageTotal,
    messageList,
    setMessageList,
    fetchMessageList,
    executeTotal,
    executeList,
    setExecuteList,
    fetchExecuteList,
    messageLoading,
    executeLoading
  }
}

export function useAlarmToWorkOrder() {
  const dispatchAlarmToWorkOrder = useRequest(
    async (params: Event.ReqAlarmToWorkOrder, onSuccess?: (data: number) => void) => {
      try {
        const res = await Event.alarmToWorkOrderApi(params)
        const { code, data } = res
        if (code === 200) {
          onSuccess?.(data)
          return data
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const dispatchAlarmToWorkOrderStatus = useRequest(
    async (params: Event.ReqAlarmToWorkOrderStatus, onSuccess?: VoidFunction) => {
      try {
        const res = await Event.alarmToWorkOrderStatusApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    dispatchAlarmToWorkOrder,
    dispatchAlarmToWorkOrderStatus,
  }
}
