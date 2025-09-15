/*
 * @Author: linqibin
 * @Date: 2023-08-22 14:53:07
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-22 15:06:50
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { ReportFormCheck } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useCallback, useState } from 'react'

export function useCheckTaskApi() {
  const [checkTaskList, setCheckTaskList] = useState<ReportFormCheck.ResCheckTaskList[]>([])
  const getCheckTaskList = useCallback(async (params: ReportFormCheck.ReqCheckList) => {
    try {
      const res = await ReportFormCheck.getCheckTaskListApi(params)
      const { code, data } = res
      if (code === 200) {
        setCheckTaskList(data)
      }
    } catch (error) {}
  }, [])

  const exportCheckTaskList = useCallback(async (params: ReportFormCheck.ReqCheckList) => {
    try {
      const res = await (<any>ReportFormCheck.exportCheckTaskListApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])

  const [checkTaskDetail, setCheckTaskDetail] = useState<ReportFormCheck.ResCheckTaskDetail[]>([])
  const [total, setTotal] = useState(0)
  const getCheckTaskDetail = useCallback(
    async (params: ReportFormCheck.ReqCheckDetail & PageType) => {
      try {
        const res = await ReportFormCheck.getCheckTaskDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setCheckTaskDetail(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    [],
  )

  const exportCheckTaskDetail = useCallback(async (params: ReportFormCheck.ReqCheckDetail) => {
    try {
      const res = await (<any>ReportFormCheck.exportCheckTaskDetailApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])

  return {
    checkTaskList,
    getCheckTaskList,
    exportCheckTaskList,
    checkTaskDetail,
    total,
    getCheckTaskDetail,
    exportCheckTaskDetail,
  }
}

export function useCheckHandlerApi() {
  const [checkHandlerList, setCheckHandlerList] = useState<ReportFormCheck.ResCheckHandlerList[]>(
    [],
  )
  const getCheckHandlerList = useCallback(async (params: ReportFormCheck.ReqCheckList) => {
    try {
      const res = await ReportFormCheck.getCheckHandlerListApi(params)
      const { code, data } = res
      if (code === 200) {
        setCheckHandlerList(data)
      }
    } catch (error) {}
  }, [])

  const exportCheckHandlerList = useCallback(async (params: ReportFormCheck.ReqCheckList) => {
    try {
      const res = await (<any>ReportFormCheck.exportCheckHandlerListApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])

  const [checkHandlerDetail, setCheckHandlerDetail] = useState<
    ReportFormCheck.ResCheckHandlerDetail[]
  >([])
  const [total, setTotal] = useState(0)
  const getCheckHandlerDetail = useCallback(
    async (params: ReportFormCheck.ReqCheckDetail & PageType) => {
      try {
        const res = await ReportFormCheck.getCheckHandlerDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setCheckHandlerDetail(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    [],
  )

  const exportCheckHandlerDetail = useCallback(async (params: ReportFormCheck.ReqCheckDetail) => {
    try {
      const res = await (<any>ReportFormCheck.exportCheckHandlerDetailApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])

  return {
    checkHandlerList,
    getCheckHandlerList,
    exportCheckHandlerList,
    checkHandlerDetail,
    total,
    getCheckHandlerDetail,
    exportCheckHandlerDetail,
  }
}

export function useCheckQuestionApi() {
  const [checkQuestionList, setCheckQuestionList] = useState<
    ReportFormCheck.ResCheckQuestionList[]
  >([])
  const getCheckQuestionList = useCallback(async (params: ReportFormCheck.ReqCheckList) => {
    try {
      const res = await ReportFormCheck.getCheckQuestionListApi(params)
      const { code, data } = res
      if (code === 200) {
        setCheckQuestionList(data)
      }
    } catch (error) {}
  }, [])

  const exportCheckQuestionList = useCallback(async (params: ReportFormCheck.ReqCheckList) => {
    try {
      const res = await (<any>ReportFormCheck.exportCheckQuestionListApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])

  const [checkQuestionDetail, setCheckQuestionDetail] = useState<
    ReportFormCheck.ResCheckQuestionDetail[]
  >([])
  const [total, setTotal] = useState(0)
  const getCheckQuestionDetail = useCallback(
    async (params: ReportFormCheck.ReqCheckDetail & PageType) => {
      try {
        const res = await ReportFormCheck.getCheckQuestionDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setCheckQuestionDetail(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    [],
  )

  const exportCheckQuestionDetail = useCallback(async (params: ReportFormCheck.ReqCheckDetail) => {
    try {
      const res = await (<any>ReportFormCheck.exportCheckQuestionDetailApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])

  return {
    checkQuestionList,
    getCheckQuestionList,
    exportCheckQuestionList,
    checkQuestionDetail,
    total,
    getCheckQuestionDetail,
    exportCheckQuestionDetail,
  }
}

export function useCheckSubTaskApi() {
  const [checkSubTaskList, setCheckSubTaskList] = useState<ReportFormCheck.ResCheckSubTaskList[]>(
    [],
  )
  const getCheckSubTaskList = useCallback(async (params: ReportFormCheck.ReqCheckList) => {
    try {
      const res = await ReportFormCheck.getCheckSubTaskListApi(params)
      const { code, data } = res
      if (code === 200) {
        setCheckSubTaskList(data)
      }
    } catch (error) {}
  }, [])

  const exportCheckSubTaskList = useCallback(async (params: ReportFormCheck.ReqCheckList) => {
    try {
      const res = await (<any>ReportFormCheck.exportCheckSubTaskListApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])

  const [checkSubTaskDetail, setCheckSubTaskDetail] = useState<
    ReportFormCheck.ResCheckSubTaskDetail[]
  >([])
  const [total, setTotal] = useState(0)
  const getCheckSubTaskDetail = useCallback(
    async (params: ReportFormCheck.ReqCheckDetail & PageType) => {
      try {
        const res = await ReportFormCheck.getCheckSubTaskDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setCheckSubTaskDetail(data.data)
          setTotal(data.total)
        }
      } catch (error) {}
    },
    [],
  )

  const exportCheckSubTaskDetail = useCallback(async (params: ReportFormCheck.ReqCheckDetail) => {
    try {
      const res = await (<any>ReportFormCheck.exportCheckSubTaskDetailApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, [])

  return {
    checkSubTaskList,
    getCheckSubTaskList,
    exportCheckSubTaskList,
    checkSubTaskDetail,
    total,
    getCheckSubTaskDetail,
    exportCheckSubTaskDetail,
  }
}
