/*
 * @Author: linqibin
 * @Date: 2021-12-17 11:45:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-02 17:37:20
 * @Description: 装维数据api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Worker } from '@/api/setting'
import { useRequest } from 'ahooks'
// import { encryptionTel } from '@/utils/format'

export function useWorkerApi() {
  const [workerList, setWorkerList] = useState<Worker.ListType[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchWorkerList, loading } = useRequest(async (params: Worker.FetchListParams) => {
    try {
      const res = await Worker.fetchWorkerListApi(params)
      const { code, data } = res
      if (code === 200) {
        setWorkerList(
          data.data.map((item) => ({
            ...item,
            key: item.workerId,
            // mobile: encryptionTel(item.mobile),
            projectIds: item.projectIds ? item.projectIds.split(',').map((id: string) => +id) : [],
          })),
        )
        setTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })

  const { run: dispatchAddOrUpdateWorker, loading: confirmLoading } = useRequest(
    async (params: Worker.AddOrUpdateParams, onSuccess?: () => void) => {
      try {
        let dispatch = Worker.dispatchAddWorkerApi
        if (params.workerId) {
          dispatch = Worker.dispatchUpdateWorkerApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const { run: dispatchAuthWorkerProject, loading: authLoading } = useRequest(
    async (params: Worker.AuthProjectParams, onSuccess?: () => void) => {
      try {
        const res = await Worker.dispatchAuthWorkerProjectApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  const dispatchDeleteWorker = useCallback(
    async (params: Worker.DeleteParams, onSuccess?: () => void) => {
      try {
        const res = await Worker.dispatchDeleteWorkerApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    total,
    workerList,
    fetchWorkerList,
    dispatchAddOrUpdateWorker,
    dispatchAuthWorkerProject,
    dispatchDeleteWorker,
    loading,
    confirmLoading,
    authLoading
  }
}
