/*
 * @Author: linqibin
 * @Date: 2022-02-18 11:00:49
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-26 09:44:58
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useCallback } from 'react'
import { useColumn, useResize } from '@/hooks'

export function useSearch() {
  const [filters, setFilters] = useState({})
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  // 条件查询
  const handleSearch = useCallback((values) => {
    setFilters(values)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])
  return {
    page,
    setPage,
    filters,
    setFilters,
    handleSearch,
  }
}

export function useColumns(_columns: any, onAction?: (type: string, record: any) => void) {
  const [size] = useResize()
  const [columns] = useColumn({
    _columns,
    // width: size > 1900 ? 130 : size <= 1366 ? 110 : 160,
    width: size < 1745 ? 150 : size < 1800 ? 130 : 110,
    actions: ['auth', 'detail', 'edit', 'delete'],
    onClick: onAction,
    // ellipsis: size <= 1366,
    fixed: 'right',
  })
  return {
    columns,
  }
}
