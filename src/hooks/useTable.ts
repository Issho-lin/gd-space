/*
 * @Author: linqibin
 * @Date: 2023-01-09 18:45:45
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-07 16:18:59
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { FormInstanceType } from '@/components/form/type'
import { useCallback, useReducer, useState } from 'react'

export default function useTable(form?: FormInstanceType) {
  const [page, updatePage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const setPage = useCallback(
    (
      _page:
        | {
            pageNum?: number
            pageSize?: number
          }
        | React.SetStateAction<typeof page>,
    ) => {
      if (typeof _page === 'function') {
        updatePage(_page)
      } else {
        updatePage((p) => ({
          ...p,
          ..._page,
        }))
      }
    },
    [],
  )

  const [filters, updateFilters] = useReducer(() => {
    if (!form) {
      return {}
    }
    return form.getFieldsValue()
  }, {})
  return {
    ...page,
    page,
    setPage,
    filters,
    updateFilters,
  }
}
