/*
 * @Author: linqibin
 * @Date: 2022-04-18 19:51:01
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 15:42:37
 * @Description: 安防巡更任务api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { SecurityPatrol } from '@/api/community'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function usePatrolListApi() {
  const [total, setTotal] = useState(0)
  const [patrolList, setPatrolList] = useState<SecurityPatrol.PatrolJobListType[]>([])

  const { run: fetchPatrolJobList, loading } = useRequest(async (params: SecurityPatrol.FetchPatrolJobParams) => {
    try {
      const res = await SecurityPatrol.fetchPatrolJobListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setPatrolList(data.data)
      }
    } catch (err) {}
  }, { manual: true })

  const { runAsync: dispatchUpdatePatrolJobStatus, loading: updateLoading } = useRequest(
    async (params: SecurityPatrol.UpdatePatroJobStatusParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityPatrol.updatePatrolJobStatusApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const { runAsync: dispatchHandlePatrolJobTime, loading: handleLoading } = useRequest(
    async (params: { id: number }, onSuccess?: () => void) => {
      try {
        const res = await SecurityPatrol.handlePatrolJobTimeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
        return res
      } catch (err) {}
    },
    { manual: true }
  )
  return {
    fetchPatrolJobList,
    loading,
    total,
    patrolList,
    dispatchUpdatePatrolJobStatus,
    dispatchHandlePatrolJobTime,
    updateLoading,
    handleLoading
  }
}

export function usePatrolExecuteApi() {
  const [patrolDetail, setPatrolDetail] = useState<SecurityPatrol.PatrolJobDetailType>()
  const [deviceAndStandard, setDeviceAndStandard] = useState<
    SecurityPatrol.PatrolJobDetailType['deviceAndStandard']
  >([])

  const { runAsync: fetchPatrolJobDetail, loading } = useRequest(async (params: { id: number }) => {
    try {
      const res = await SecurityPatrol.fetchPatrolJobDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setPatrolDetail(data)
        setDeviceAndStandard(data.deviceAndStandard)
      }
      return res
    } catch (err) {}
  }, { manual: true })

  const { run: dispatchAddPatrolJob, loading: confirmLoading } = useRequest(
    async (params: SecurityPatrol.AddPatrolJobParams, onSuccess?: () => void) => {
      try {
        const res = await SecurityPatrol.addPatrolJobReportApi(params)
        const { code } = res
        if (code) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    fetchPatrolJobDetail,
    patrolDetail,
    deviceAndStandard,
    dispatchAddPatrolJob,
    loading,
    confirmLoading
  }
}

export function usePatrolReportApi() {
  const [total, setTotal] = useState(0)
  const [patrolReport, setPatrolReport] = useState<SecurityPatrol.PatrolReportType[]>([])
  const [patrolReportDetail, setPatrolReportDetail] =
    useState<SecurityPatrol.PatrolReportDetailType>()

  const { run: fetchPatrolJobReport, loading } = useRequest(
    async (params: SecurityPatrol.FetchPatrolReportParams) => {
      try {
        const res = await SecurityPatrol.fetchPatrolJobReportApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setPatrolReport(data.data)
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const { run: fetchPatrolReportDetail, loading: detailLoading } = useRequest(
    async (params: SecurityPatrol.FetchPatrolReportDetailParams) => {
      try {
        const res = await SecurityPatrol.fetchPatrolReportDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setPatrolReportDetail(data)
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    fetchPatrolJobReport,
    total,
    loading,
    patrolReport,
    fetchPatrolReportDetail,
    patrolReportDetail,
    detailLoading
  }
}
