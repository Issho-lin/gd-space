import { PushProvider } from '@/api/operate'
import { useRequest } from 'ahooks'
import { useState } from 'react'

export function usePushProviderApi() {
  const [total, setTotal] = useState(0)
  const [providerList, setProviderList] = useState<PushProvider.ResPushProviderPages[]>([])
  const { run: getPushProviderPages, loading } = useRequest(async (params: PushProvider.ReqPushProviderPages) => {
    try {
      const res = await PushProvider.getPushProviderPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setProviderList(data.records)
      }
    } catch (error) {}
  }, { manual: true })

  const addPushProvider = useRequest(
    async (params: PushProvider.ReqAddPushProvider, onSuccess?: VoidFunction) => {
      try {
        const res = await PushProvider.addPushProviderApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const updatePushProvider = useRequest(
    async (params: PushProvider.ReqUpdatePushProvider, onSuccess?: VoidFunction) => {
      try {
        const res = await PushProvider.updatePushProviderApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const changePushProviderStatus = useRequest(
    async (params: PushProvider.ReqChangePushProviderStatus, onSuccess?: VoidFunction) => {
      try {
        const res = await PushProvider.changePushProviderStatusApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    total,
    providerList,
    getPushProviderPages,
    addPushProvider,
    updatePushProvider,
    changePushProviderStatus,
    loading
  }
}
