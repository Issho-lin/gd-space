/*
 * @Author: linqibin
 * @Date: 2023-01-13 10:18:10
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-15 15:39:59
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Patrol } from '@/api/integration'
import { useCallback, useState } from 'react'
import { downloadExcel } from '@/utils/file'
import { message } from 'antd'
import { useRequest } from 'ahooks'

export function usePatrolRecordApi() {
  // 查询列表
  const [recordList, setRecordList] = useState<Patrol.PatrolRecordType[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchPatrolList, loading } = useRequest(async (params: Patrol.PatrolListParams & PageType) => {
    try {
      const res = await Patrol.fetchPatrolListApi(params)
      const { code, data } = res
      if (code === 200) {
        setRecordList(data.data)
        setTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })
  // 导出
  const { run: exportPatrolRecord, loading: exportLoading } = useRequest(async (params: Patrol.PatrolListParams) => {
    try {
      const res = await (<any>Patrol.exportPatrolRecordApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (err) {}
  }, { manual: true })
  return {
    recordList,
    total,
    fetchPatrolList,
    exportPatrolRecord,
    loading,
    exportLoading
  }
}

export function usePatrolAlarmApi() {
  const [total, setTotal] = useState(0)
  const [alarmList, setAlarmList] = useState<Patrol.PatrolAlarmType[]>([])
  /** 查询 */
  const fetchPatrolAlarm = useCallback(async (params: Patrol.PatrolAlarmParams & PageType) => {
    try {
      const res = await Patrol.fetchPatrolAlarmApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setAlarmList(data.data)
      }
    } catch (error) {}
  }, [])
  /** 导出 */
  const dispatchExportPatrolAlarm = useCallback(async (params: Patrol.PatrolAlarmParams) => {
    try {
      const res = await (<any>Patrol.exportPatrolAlarmApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])
  /** 消警 */
  const dispatchRemoveAlarm = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await Patrol.removeAlarmApi(params)
        if (res.code === 200) {
          onSuccess?.()
          if (res.message) {
            message.success(res.message)
          }
        }
      } catch (error) {}
    },
    [],
  )
  /** 处理 */
  const dispatchProcessAlarm = useCallback(
    async (params: Patrol.ProcessAlarmParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Patrol.processAlarmApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    alarmList,
    fetchPatrolAlarm,
    dispatchExportPatrolAlarm,
    dispatchRemoveAlarm,
    dispatchProcessAlarm,
  }
}
