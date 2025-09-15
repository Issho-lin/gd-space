/*
 * @Author: linqibin
 * @Date: 2022-01-20 09:57:13
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-05 16:52:18
 * @Description: 开门记录api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { AccessRecord } from '@/api/community'
import { InvitePassType, TemporaryUserTypes } from '@/assets/define/const'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useAccessOpenRecordApi() {
  const [openLog, setOpenLog] = useState<AccessRecord.OpenLogType[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchOpenLog, loading } = useRequest(async (params: AccessRecord.FetchOpenLogParams) => {
    try {
      const res = await AccessRecord.fetchOpenLogListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setOpenLog(
          data.data.map((item) => ({
            ...item,
            key: item.logId,
          })),
        )
      }
    } catch (err) {}
  }, { manual: true })

  const [picUrl, setPicUrl] = useState<string>()
  /** 开门记录详情 */
  const fetchOpenLogDetail = useCallback(async (params: { logId: number }) => {
    try {
      const res = await AccessRecord.fetchOpenLogDetailApi(params)
      if (res.code === 200) {
        setPicUrl(res.data)
      }
    } catch (error) {}
  }, [])
  return {
    fetchOpenLog,
    openLog,
    total,
    fetchOpenLogDetail,
    picUrl,
    setPicUrl,
    loading
  }
}

export function useAccessInviteRecordApi() {
  const [inviteLog, setInviteLog] = useState<AccessRecord.InviteLogType[]>([])
  const [inviteLogTotal, setInviteLogTotal] = useState(0)
  const [openLog, setOpenLog] = useState<AccessRecord.VisitorLogType[]>([])
  const [openLogTotal, setOpenLogTotal] = useState(0)

  const { run: fetchVisitorOpenLog, loading: logLoading } = useRequest(async (params: AccessRecord.FetchVisitorLogParams) => {
    try {
      const res = await AccessRecord.fetchVisitorOpenLogApi(params)
      const { code, data } = res
      if (code === 200) {
        setOpenLog(data.data)
        setOpenLogTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })

  // 查询访客邀请记录
  const { run: fetchVisitorInviteLog, loading } = useRequest(async (params: AccessRecord.FetchInviteLogParams) => {
    try {
      const res = await AccessRecord.fetchVisitorInviteLogApi(params)
      const { code, data } = res
      if (code === 200) {
        setInviteLog(
          data.data.map((item) => ({
            ...item,
            personTypeName: TemporaryUserTypes.find((t) => t.value === item.personType)?.label,
            passTypeName: InvitePassType.find((i) => i.value === item.passType)?.label,
          })),
        )
        setInviteLogTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })
  // 导出邀请记录
  const { runAsync: downloadVisitorInviteLog, loading: downloading } = useRequest(
    async (params: AccessRecord.DownloadInviteLogParams) => {
      try {
        const res = await (<any>AccessRecord.downloadVisitorInviteLogApi(params))
        downloadExcel(res)
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    fetchVisitorOpenLog,
    openLog,
    openLogTotal,
    fetchVisitorInviteLog,
    inviteLog,
    inviteLogTotal,
    downloadVisitorInviteLog,
    loading,
    logLoading,
    downloading
  }
}
