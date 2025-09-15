/*
 * @Author: linqibin
 * @Date: 2023-01-12 15:24:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 09:59:05
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useState } from 'react'
import { Invade } from '@/api/integration'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useInvadeAlarmApi() {
  // 列表查询
  const [alarmList, setAlarmList] = useState<Invade.InvadeAlarmType[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchInvadeAlarmList, loading } = useRequest(
    async (params: Invade.FetchAlarmParams) => {
      try {
        const res = await Invade.fetchInvadeAlarmListApi(params)
        const { code, data } = res
        if (code === 200) {
          setAlarmList(data.data)
          setTotal(data.total)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  // 详情
  const [alarmDetail, setAlarmDetail] = useState<Invade.InvadeDetailType>()
  const { runAsync: getInvadeAlarmDetail, loading: detLoading } = useRequest(
    async (params: { id: number }) => {
      try {
        const res = await Invade.getInvadeAlarmDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setAlarmDetail(data)
          return {
            ...data,
            scenePicture: [
              data.scenePicture1,
              data.scenePicture2,
              data.scenePicture3,
              data.scenePicture4,
              data.scenePicture5,
            ],
            processedPicture: [
              data.processedPicture1,
              data.processedPicture2,
              data.processedPicture3,
              data.processedPicture4,
              data.processedPicture5,
            ].filter((item) => !!item),
          }
        }
      } catch (err) {}
    },
    { manual: true },
  )
  // 处理报警
  const { run: handleInvadeAlarm, loading: handleLoading } = useRequest(
    async (params: Invade.HandleAlarmParams, onSuccess?: () => void) => {
      try {
        const res = await Invade.handleInvadeAlarmApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  // 消警
  const { run: cancelInvadeAlarm, loading: canLoading } = useRequest(
    async (params: Invade.CancelInvadeAlarmParams, onSuccess?: () => void) => {
      try {
        const res = await Invade.cancelInvadeAlarmApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          // message.success(msg)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  //  导出
  const { run: exportInvadeAlarm, loading: exportLoading } = useRequest(
    async (params: Invade.InvadeAlarmParams) => {
      try {
        const res = await (<any>Invade.exportInvadeAlarmApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  return {
    alarmList,
    total,
    loading,
    fetchInvadeAlarmList,
    alarmDetail,
    detLoading,
    getInvadeAlarmDetail,
    handleInvadeAlarm,
    handleLoading,
    cancelInvadeAlarm,
    canLoading,
    exportInvadeAlarm,
    exportLoading,
  }
}

export function useDefenseApi() {
  const [total, setTotal] = useState(0)
  const [defencePages, setDefencePages] = useState<Invade.ResIntrusionDefencePage[]>([])
  const { run: getIntrusionDefencePages, loading } = useRequest(
    async (params: Invade.ReqIntrusionDefencePages) => {
      try {
        const res = await Invade.getIntrusionDefencePagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setDefencePages(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    { manual: true },
  )

  const { runAsync: intrusionDefence, loading: confirmLoading } = useRequest(
    async (params: Invade.ReqIntrusionDefence, onSuccess?: VoidFunction) => {
      try {
        const res = await Invade.intrusionDefenceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true },
  )

  return {
    total,
    defencePages,
    getIntrusionDefencePages,
    intrusionDefence,
    loading,
    confirmLoading,
  }
}
