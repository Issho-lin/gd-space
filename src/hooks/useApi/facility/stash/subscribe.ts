import { StashSubscribe } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useStashSubscribeApi() {
  const [total, setTotal] = useState(0)
  const [stashSubscribePages, setStashSubscribePages] = useState<
    StashSubscribe.ResStashSubscribePages[]
  >([])

  const { run: getStashSubscribePages, loading } = useRequest(
    async (params: StashSubscribe.ReqStashSubscribePages) => {
      try {
        const res = await StashSubscribe.getStashSubscribePagesApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setStashSubscribePages(data.data)
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const postStashSubscribe = useRequest(
    async (params: StashSubscribe.ReqStashSubscribe, onSuccess?: VoidFunction) => {
      try {
        const res = await StashSubscribe.postStashSubscribeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const postStashSubscribeAudit = useRequest(
    async (params: StashSubscribe.ReqStashSubscribeAudit, onSuccess?: VoidFunction) => {
      try {
        const res = await StashSubscribe.postStashSubscribeAuditApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const [stashSubscribeDetail, setStashSubscribeDetail] =
    useState<StashSubscribe.ResStashSubscribePages>()
  const getStashSubscribeById = useCallback(async (id: number) => {
    try {
      const res = await StashSubscribe.getStashSubscribeByIdApi(id)
      const { code, data } = res
      if (code === 200) {
        setStashSubscribeDetail(data)
        return data
      }
    } catch (error) {}
  }, [])

  return {
    total,
    loading,
    stashSubscribePages,
    getStashSubscribePages,
    postStashSubscribe,
    postStashSubscribeAudit,
    stashSubscribeDetail,
    getStashSubscribeById,
  }
}
