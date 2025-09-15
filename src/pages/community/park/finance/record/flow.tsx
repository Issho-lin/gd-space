/*
 * @Author: linqibin
 * @Date: 2022-02-24 19:15:40
 * @LastEditors: linqibin
 * @LastEditTime: 2022-03-11 10:09:10
 * @Description: 财务详情（月卡收入/临停收入/异常收入）
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Table } from '@/components'
import { useApi } from '@/hooks'
import { useCallback, useEffect, useState } from 'react'
import { cardColumns, tempColumns, abnormalColumns } from './const'

function useSearch(
  fetch: (arg0: {
    pageNum: number
    pageSize: number
    projectId?: number
    dayTime?: string
  }) => void,
  projectId?: number,
  dayTime?: string,
) {
  const [pageIdx, setPageIdx] = useState(1)
  const [filters, setFilters] = useState({})
  const fetchList = useCallback(() => {
    if (!projectId) {
      return
    }
    fetch({
      pageNum: pageIdx,
      pageSize: 10,
      dayTime,
      projectId,
      ...filters,
    })
  }, [dayTime, fetch, filters, pageIdx, projectId])

  const onSearch = useCallback((v) => {
    setFilters({
      searchKey: v || undefined,
    })
  }, [])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  return {
    onSearch,
    pageIdx,
    setPageIdx,
  }
}
type PropsType = {
  projectId?: number
  dayTime?: string
}

export const CardIncomeFlow: React.FC<PropsType> = ({ projectId, dayTime }) => {
  const { useParkFinanceRecordApi } = useApi('ParkFinance')
  const { fetchFinanceCardList, financeCardList, financeCardTotal } = useParkFinanceRecordApi()
  const { pageIdx, setPageIdx } = useSearch(fetchFinanceCardList, projectId, dayTime)

  return (
    <>
      {/* <Search
        placeholder="输入人员姓名"
        onSearch={onSearch}
        style={{ width: 247, marginBottom: 13 }}
      /> */}
      <Table
        rowKey="id"
        columns={cardColumns}
        dataSource={financeCardList}
        total={financeCardTotal}
        current={pageIdx}
        onChange={setPageIdx}
      />
    </>
  )
}

export const TempIncomeFlow: React.FC<PropsType> = ({ projectId, dayTime }) => {
  const { useParkFinanceRecordApi } = useApi('ParkFinance')
  const { fetchFinanceTempList, financeTempList, financeTempTotal } = useParkFinanceRecordApi()
  const { pageIdx, setPageIdx } = useSearch(fetchFinanceTempList, projectId, dayTime)

  return (
    <>
      {/* <Search
        placeholder="输入人员姓名"
        style={{ width: 247, marginBottom: 13 }}
        onSearch={onSearch}
      /> */}
      <Table
        rowKey="id"
        columns={tempColumns}
        dataSource={financeTempList}
        total={financeTempTotal}
        current={pageIdx}
        onChange={setPageIdx}
      />
    </>
  )
}

export const AbnormalIncomeFlow: React.FC<PropsType> = ({ projectId, dayTime }) => {
  const { useParkFinanceRecordApi } = useApi('ParkFinance')
  const { fetchFinanceAbnormalList, financeAbnormalList, financeAbnormalTotal } =
    useParkFinanceRecordApi()
  const { pageIdx, setPageIdx } = useSearch(fetchFinanceAbnormalList, projectId, dayTime)

  return (
    <>
      {/* <Search
        placeholder="输入人员姓名"
        style={{ width: 247, marginBottom: 13 }}
        onSearch={onSearch}
      /> */}
      <Table
        rowKey="id"
        columns={abnormalColumns}
        dataSource={financeAbnormalList}
        total={financeAbnormalTotal}
        current={pageIdx}
        onChange={setPageIdx}
      />
    </>
  )
}
