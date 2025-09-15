/*
 * @Author: linqibin
 * @Date: 2023-08-22 14:53:07
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 14:28:21
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { ReportFormMaintain } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useCallback, useState } from 'react'

export function useMaintainTaskApi() {
  const [maintainTaskList, setMaintainTaskList] = useState<
    ReportFormMaintain.ResMaintainTaskList[]
  >([])
  const getMaintainTaskList = useCallback(async (params: ReportFormMaintain.ReqMaintainList) => {
    try {
      const res = await ReportFormMaintain.getMaintainTaskListApi(params)
      const { code, data } = res
      if (code === 200) {
        setMaintainTaskList(data)
      }
    } catch (error) {}
  }, [])

  const exportMaintainTaskList = useCallback(async (params: ReportFormMaintain.ReqMaintainList) => {
    try {
      const res = await (<any>ReportFormMaintain.exportMaintainTaskListApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])

  const [maintainTaskDetail, setMaintainTaskDetail] = useState<
    ReportFormMaintain.ResMaintainTaskDetail[]
  >([])
  const [total, setTotal] = useState(0)
  const getMaintainTaskDetail = useCallback(
    async (params: ReportFormMaintain.ReqMaintainDetail & PageType) => {
      try {
        const res = await ReportFormMaintain.getMaintainTaskDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setMaintainTaskDetail(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    [],
  )

  const exportMaintainTaskDetail = useCallback(
    async (params: ReportFormMaintain.ReqMaintainDetail) => {
      try {
        const res = await (<any>ReportFormMaintain.exportMaintainTaskDetailApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    [],
  )

  return {
    maintainTaskList,
    getMaintainTaskList,
    exportMaintainTaskList,
    maintainTaskDetail,
    total,
    getMaintainTaskDetail,
    exportMaintainTaskDetail,
  }
}

export function useMaintainHandlerApi() {
  const [maintainHandlerList, setMaintainHandlerList] = useState<
    ReportFormMaintain.ResMaintainHandlerList[]
  >([])
  const getMaintainHandlerList = useCallback(async (params: ReportFormMaintain.ReqMaintainList) => {
    try {
      const res = await ReportFormMaintain.getMaintainHandlerListApi(params)
      const { code, data } = res
      if (code === 200) {
        setMaintainHandlerList(data)
      }
    } catch (error) {}
  }, [])

  const exportMaintainHandlerList = useCallback(
    async (params: ReportFormMaintain.ReqMaintainList) => {
      try {
        const res = await (<any>ReportFormMaintain.exportMaintainHandlerListApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    [],
  )

  const [maintainHandlerDetail, setMaintainHandlerDetail] = useState<
    ReportFormMaintain.ResMaintainHandlerDetail[]
  >([])
  const [total, setTotal] = useState(0)
  const getMaintainHandlerDetail = useCallback(
    async (params: ReportFormMaintain.ReqMaintainDetail & PageType) => {
      try {
        const res = await ReportFormMaintain.getMaintainHandlerDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setMaintainHandlerDetail(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    [],
  )

  const exportMaintainHandlerDetail = useCallback(
    async (params: ReportFormMaintain.ReqMaintainDetail) => {
      try {
        const res = await (<any>ReportFormMaintain.exportMaintainHandlerDetailApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    [],
  )

  return {
    maintainHandlerList,
    getMaintainHandlerList,
    exportMaintainHandlerList,
    maintainHandlerDetail,
    total,
    getMaintainHandlerDetail,
    exportMaintainHandlerDetail,
  }
}

export function useMaintainCategoryApi() {
  const [maintainCategoryList, setMaintainCategoryList] = useState<
    ReportFormMaintain.ResMaintainCategoryList[]
  >([])
  const getMaintainCategoryList = useCallback(
    async (params: ReportFormMaintain.ReqMaintainList) => {
      try {
        const res = await ReportFormMaintain.getMaintainCategoryListApi(params)
        const { code, data } = res
        if (code === 200) {
          setMaintainCategoryList(data)
        }
      } catch (error) {}
    },
    [],
  )

  const exportMaintainCategoryList = useCallback(
    async (params: ReportFormMaintain.ReqMaintainList) => {
      try {
        const res = await (<any>ReportFormMaintain.exportMaintainCategoryListApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    [],
  )

  const [maintainCategoryDetail, setMaintainCategoryDetail] = useState<
    ReportFormMaintain.ResMaintainCategoryDetail[]
  >([])
  const [total, setTotal] = useState(0)
  const getMaintainCategoryDetail = useCallback(
    async (params: ReportFormMaintain.ReqMaintainDetail & PageType) => {
      try {
        const res = await ReportFormMaintain.getMaintainCategoryDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setMaintainCategoryDetail(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    [],
  )

  const exportMaintainCategoryDetail = useCallback(
    async (params: ReportFormMaintain.ReqMaintainDetail) => {
      try {
        const res = await (<any>ReportFormMaintain.exportMaintainCategoryDetailApi(params))
        if (res) {
          downloadExcel(res)
        }
      } catch (error) {}
    },
    [],
  )

  return {
    maintainCategoryList,
    getMaintainCategoryList,
    exportMaintainCategoryList,
    maintainCategoryDetail,
    total,
    getMaintainCategoryDetail,
    exportMaintainCategoryDetail,
  }
}
