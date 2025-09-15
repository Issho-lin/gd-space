/*
 * @Author: liuyue
 * @Date: 2023-04-20 15:21:13
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 10:00:49
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Running } from '@/api/operate'
import { useRequest } from 'ahooks'
import { useState } from 'react'

export function useRunLogApi() {
  const [total, setTotal] = useState(0)
  const [runLogList, setRunLogrList] = useState<any[]>([])

  const { run: fetchRunLogPag, loading } = useRequest(async (params: Running.runLogPageParams) => {
    try {
      const res: any = await Running.fetchRunLogPageApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setRunLogrList(data.records)
      }
    } catch (error) {}
  }, { manual: true })

  const [runLogDetail, setRunLogDetail] = useState<any>({})
  const { run: fetchRunLogDetail, loading: detLoading } = useRequest(async (params: { logId: string }) => {
    try {
      const res: any = await Running.fetchRunLogDetailApi(params)
      const { code, data } = res
      if (code === 200) {
        setRunLogDetail(data)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    total,
    runLogList,
    loading,
    fetchRunLogPag,
    runLogDetail,
    fetchRunLogDetail,
    detLoading
  }
}
