/*
 * @Author: liuyue
 * @Date: 2022-05-12 14:24:00
 * @LastEditors: liuyue
 * @LastEditTime: 2022-05-27 14:42:27
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { PatrolRecord } from '@/api/community'
import { useCallback, useState } from 'react'

//一键巡检
export function useOneClickInspectionAPi() {
  const oneClickInspection = useCallback(
    async (params: PatrolRecord.OneClickInspectionParams, onSuccess?: () => void) => {
      try {
        const res = await PatrolRecord.dispatchOneClickInspection(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  return {
    oneClickInspection,
  }
}

//巡检记录左侧列表
export function useInspectionItemInfoAPi() {
  const [recordList, setRecordList] = useState<any>([])
  const [recordInfo, setRecordInfo] = useState<any>([])

  const fetchInspectionItemInfo = useCallback(
    async (params: PatrolRecord.FetchInspectionItemInfoParams) => {
      try {
        const res: any = await PatrolRecord.FetchInspectionItemInfo(params)
        const { code, data } = res
        if (code === 200) {
          setRecordList(data.platformInspectionRecordList || [])
          setRecordInfo({
            inspectionDeviceCount: data.inspectionDeviceCount,
            normalCount: data.normalCount,
            faultCount: data.faultCount,
          })
        }
      } catch (err) {}
    },
    [],
  )

  return {
    recordInfo,
    recordList,
    fetchInspectionItemInfo,
  }
}

//分页查询巡检报告
export function useInspectionPageAPi() {
  const [inspectionPage, setInspectionPage] = useState<any>([])
  const [total, setTotal] = useState(0)

  const fetchInspectionPage = useCallback(
    async (params: PatrolRecord.FetchInspectionPageParams) => {
      try {
        const res: any = await PatrolRecord.FetchInspectionPage(params)
        const { code, data } = res
        if (code === 200) {
          setInspectionPage(data.data)
          setTotal(data.total)
        }
      } catch (err) {}
    },
    [],
  )

  return {
    total,
    inspectionPage,
    fetchInspectionPage,
  }
}

//巡检报告数量统计-列表头部设备数量、检查项、异常项
export function useInspectionTotalAPi() {
  const [inspectionTotal, setInspectionTotal] = useState<any>([])

  const fetchInspectionTotal = useCallback(
    async (params: PatrolRecord.FetchTotalInspectionDeviceParams) => {
      try {
        const res = await PatrolRecord.FetchTotalInspectionDevice(params)
        const { code, data } = res
        if (code === 200) {
          setInspectionTotal(data)
        }
      } catch (err) {}
    },
    [],
  )

  return {
    inspectionTotal,
    fetchInspectionTotal,
  }
}

//巡检报告
export function useInspectionReportAPi() {
  const [inspectionReport, setInspectionReport] = useState<any>({})

  const fetchInspectionReport = useCallback(
    async (params: PatrolRecord.FetchInspectionReportParams) => {
      try {
        const res: any = await PatrolRecord.FetchInspectionReport(params)
        const { code, data } = res
        if (code === 200) {
          data.platformInspectionReportVOList = data.platformInspectionReportVOList
            ? data.platformInspectionReportVOList
            : []
          setInspectionReport(data)
        }
      } catch (err) {}
    },
    [],
  )

  return {
    inspectionReport,
    fetchInspectionReport,
    setInspectionReport,
  }
}
