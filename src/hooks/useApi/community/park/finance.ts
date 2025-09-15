/*
 * @Author: linqibin
 * @Date: 2022-02-24 15:03:10
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-11 11:37:05
 * @Description: 财务管控api相关hooks
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { ParkFinance } from '@/api/community'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useParkFinanceRecordApi() {
  const [financeList, setFinanceList] = useState<ParkFinance.FinanceListType[]>([])
  const [total, setTotal] = useState(0)
  const [financeCardList, setFinanceCardList] = useState<ParkFinance.FinanceCardListType[]>([])
  const [financeCardTotal, setFinanceCardTotal] = useState(0)
  const [financeTempList, setFinanceTempList] = useState<ParkFinance.FinanceTempListType[]>([])
  const [financeTempTotal, setFinanceTempTotal] = useState(0)
  const [financeAbnormalList, setFinanceAbnormalList] = useState<
    ParkFinance.FinanceAbnormalListType[]
  >([])
  const [financeAbnormalTotal, setFinanceAbnormalTotal] = useState(0)

  const { run: fetchFinanceList, loading } = useRequest(async (params: ParkFinance.FetchListParams) => {
    try {
      const res = await ParkFinance.fetchFinanceListApi(params)
      const { code, data } = res
      if (code === 200) {
        setFinanceList(
          data.data.map((item) => {
            const { startTime, endTime } = item
            const split = startTime && endTime ? '~' : ''
            const start = startTime || ''
            const end = endTime || ''
            const time = start + split + end
            return {
              ...item,
              dayTime: time || '--',
            }
          }),
        )
        setTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })

  const { run: fetchFinanceCardList, loading: cardLoading } = useRequest(async (params: ParkFinance.FetchFinanceDetailParams) => {
    try {
      const res = await ParkFinance.fetchFinanceCardListApi(params)
      const { code, data } = res
      if (code === 200) {
        setFinanceCardList(data.data)
        setFinanceCardTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })

  const { run: fetchFinanceTempList, loading: tempLoading } = useRequest(async (params: ParkFinance.FetchFinanceDetailParams) => {
    try {
      const res = await ParkFinance.fetchFinanceTempListApi(params)
      const { code, data } = res
      if (code === 200) {
        setFinanceTempTotal(data.total)
        setFinanceTempList(data.data)
      }
    } catch (err) {}
  }, { manual: true })

  const { run: fetchFinanceAbnormalList, loading: abnormalLoading } = useRequest(
    async (params: ParkFinance.FetchFinanceDetailParams) => {
      try {
        const res = await ParkFinance.fetchFinanceAbnormalListApi(params)
        const { code, data } = res
        if (code === 200) {
          setFinanceAbnormalTotal(data.total)
          setFinanceAbnormalList(data.data)
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const { run: dispatchReviewFinance, loading: reviewLoading } = useRequest(
    async (params: ParkFinance.ReviceFinanceParams, onSuccess?: () => void) => {
      try {
        const res = await ParkFinance.reviewFinanceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    fetchFinanceList,
    financeList,
    total,
    loading,
    fetchFinanceTempList,
    financeTempList,
    financeTempTotal,
    tempLoading,
    fetchFinanceAbnormalList,
    financeAbnormalList,
    financeAbnormalTotal,
    abnormalLoading,
    fetchFinanceCardList,
    financeCardList,
    financeCardTotal,
    cardLoading,
    dispatchReviewFinance,
    reviewLoading
  }
}

export function useParkFinanceClearApi() {
  const [clearTime, setClearTime] = useState<string>()
  // 获取清算起始时间
  const fetchFinanceClearTime = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await ParkFinance.fetchFinanceClearTimeApi(params)
      const { code, data } = res
      if (code === 200) {
        setClearTime(data)
      }
    } catch (err) {}
  }, [])
  // 清算-保存
  const { run: dispatchSaveFinanceClear, loading: confirmLoading } = useRequest(
    async (params: ParkFinance.ClearParams, onSuccess?: () => void) => {
      try {
        const res = await ParkFinance.saveFinanceClearApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  return {
    fetchFinanceClearTime,
    clearTime,
    setClearTime,
    dispatchSaveFinanceClear,
    confirmLoading
  }
}

export function useParkFinanceAuditApi() {
  const dispatchConfirmFinanceAudit = useRequest(
    async (params: ParkFinance.ConfirmFinanceParams, onSuccess?: () => void) => {
      try {
        const res = await ParkFinance.confirmFinanceApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const dispatchConfirmCardAudit = useRequest(
    async (params: ParkFinance.ConfirmAuditParams, onSuccess?: () => void) => {
      try {
        const res = await ParkFinance.confirmCardAuditApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const dispatchConfirmTempAudit = useRequest(
    async (params: ParkFinance.ConfirmAuditParams, onSuccess?: () => void) => {
      try {
        const res = await ParkFinance.confirmTempAuditApi(params)
        const { code } = res
        if (code) {
          onSuccess?.()
        }
      } catch (err) {}
    },
   { manual: true }
  )
  return {
    dispatchConfirmFinanceAudit,
    dispatchConfirmCardAudit,
    dispatchConfirmTempAudit,
  }
}

export function useParkCardAuditApi() {
  const [cardAuditList, setCardAuditList] = useState<ParkFinance.AuditListType[]>([])
  const [cardAuditTotal, setCardAuditTotal] = useState(0)
  const [cardAuditDetail, setCardAuditDetail] = useState<ParkFinance.CardAuditDetailType[]>([])
  const [cardDetailTotal, setCardDetailTotal] = useState(0)

  const { run: fetchCardAuditList, loading } = useRequest(async (params: ParkFinance.FetchListParams) => {
    try {
      const res = await ParkFinance.fetchCardAuditListApi(params)
      const { code, data } = res
      if (code === 200) {
        setCardAuditList(data.data)
        setCardAuditTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })

  const { run: dispatchConfirmCardAudit, loading: confirmLoading } = useRequest(
    async (params: ParkFinance.ConfirmAuditParams, onSuccess?: () => void) => {
      try {
        const res = await ParkFinance.confirmCardAuditApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const { run: fetchCardAuditDetail, loading: detailLoading } = useRequest(
    async (params: ParkFinance.FetchCardAuditDetailParams) => {
      try {
        const res = await ParkFinance.fetchCardAuditDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setCardAuditDetail(data.data)
          setCardDetailTotal(data.total)
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    cardAuditList,
    cardAuditTotal,
    fetchCardAuditList,
    dispatchConfirmCardAudit,
    fetchCardAuditDetail,
    cardAuditDetail,
    setCardAuditDetail,
    cardDetailTotal,
    loading,
    confirmLoading,
    detailLoading
  }
}

export function useParkTempAuditApi() {
  const [tempAuditList, setTempAuditList] = useState<ParkFinance.AuditListType[]>([])
  const [tempAuditTotal, setTempAUditTotal] = useState(0)
  const [tempAuditDetail, setTempAuditDetail] = useState<ParkFinance.TempAuditDetailType[]>([])
  const [tempDetailTotal, setTempDetailTotal] = useState(0)

  const { run: fetchTempAuditList, loading } = useRequest(async (params: ParkFinance.FetchListParams) => {
    try {
      const res = await ParkFinance.fetchTempAuditListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTempAuditList(data.data)
        setTempAUditTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })

  const { run: dispatchConfirmTempAudit, loading: confirmLoading } = useRequest(
    async (params: ParkFinance.ConfirmAuditParams, onSuccess?: () => void) => {
      try {
        const res = await ParkFinance.confirmTempAuditApi(params)
        const { code } = res
        if (code) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const { run: fetchTempAuditDetail, loading: detailLoading } = useRequest(
    async (params: ParkFinance.FetchTempAuditDetailParams) => {
      try {
        const res = await ParkFinance.fetchTempAuditDetailApi(params)
        const { code, data } = res
        if (code === 200) {
          setTempDetailTotal(data.total)
          setTempAuditDetail(data.data)
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    tempAuditList,
    tempAuditTotal,
    fetchTempAuditList,
    dispatchConfirmTempAudit,
    fetchTempAuditDetail,
    tempAuditDetail,
    setTempAuditDetail,
    tempDetailTotal,
    loading,
    confirmLoading,
    detailLoading
  }
}
