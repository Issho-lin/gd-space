/*
 * @Author: linqibin
 * @Date: 2024-08-23 15:56:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-23 17:45:30
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { MeterReadingApprover } from '@/api/energy'
import { isJSON } from '@/utils/tool'
import { useRequest } from 'ahooks'

type User = { userId: number; userName: string; type: string }

export type IDetail = MeterReadingApprover.ResApproverConfigPages & {
  publicTaskPoolDispatcher: User[]
  publicTaskPoolHandler: User[]
  taskApprover: User[]
}

export function useMeterApproverApi() {
  const {
    run: getApproverConfigPages,
    data: { total = 0, records = [] } = {},
    loading,
  } = useRequest(
    async (params: MeterReadingApprover.ReqApproverConfigPages) => {
      const res = await MeterReadingApprover.getApproverConfigPagesApi(params)
      if (res.code) {
        return {
          total: res.data.total,
          records: res.data.records.map((item) => ({
            ...item,
            publicTaskPoolDispatcher: isJSON(item.publicTaskPoolDispatcher)
              ? JSON.parse(item.publicTaskPoolDispatcher)
              : [],
            publicTaskPoolHandler: isJSON(item.publicTaskPoolHandler)
              ? JSON.parse(item.publicTaskPoolHandler)
              : [],
            taskApprover: isJSON(item.taskApprover) ? JSON.parse(item.taskApprover) : [],
          })),
        } as { total: number; records: IDetail[] }
      }
      return { total: 0, records: [] }
    },
    { manual: true },
  )

  const { runAsync: saveOrUpdateApprover, loading: confirmLoading } = useRequest(
    async (params: MeterReadingApprover.ReqSaveOrUpdateApprover) => {
      const res = await MeterReadingApprover.saveOrUpdateApproverApi(params)
      if (res.code === 200) {
        return Promise.resolve('success')
      }
      return Promise.reject(new Error('fail'))
    },
    { manual: true },
  )

  const { run: getApproverConfigDetail, data: detail } = useRequest(
    async (params: { id: number }) => {
      const res = await MeterReadingApprover.getApproverConfigDetailApi(params)
      if (res.code === 200) {
        return {
          ...res.data,
          publicTaskPoolDispatcher: isJSON(res.data.publicTaskPoolDispatcher)
            ? JSON.parse(res.data.publicTaskPoolDispatcher)
            : [],
          publicTaskPoolHandler: isJSON(res.data.publicTaskPoolHandler)
            ? JSON.parse(res.data.publicTaskPoolHandler)
            : [],
          taskApprover: isJSON(res.data.taskApprover) ? JSON.parse(res.data.taskApprover) : [],
        } as IDetail
      }
    },
    { manual: true },
  )

  return {
    getApproverConfigPages,
    loading,
    total,
    records,
    saveOrUpdateApprover,
    confirmLoading,
    getApproverConfigDetail,
    detail,
  }
}
