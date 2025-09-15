/*
 * @Author: linqibin
 * @Date: 2021-12-07 15:28:40
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 09:59:46
 * @Description: 操作日志api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState } from 'react'
import { Log } from '@/api/setting'
import { useRequest } from 'ahooks'

export function useLogApi() {
  const [logList, setLogList] = useState<Log.ListType[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchLogList, loading } = useRequest(async (params: Log.FetchListParams) => {
    try {
      const res = await Log.fetchLogListApi(params)
      const { code, data } = res
      if (code === 200) {
        setLogList(
          data.data.map((item) => ({
            key: item.id,
            ...item,
          })),
        )
        setTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })
  return {
    logList,
    total,
    fetchLogList,
    loading
  }
}
