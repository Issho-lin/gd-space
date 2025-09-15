import { SMS } from '@/api/operate'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useSmsProviderApi() {
  const [SmsProviderList, setSmsProviderList] = useState<SMS.ResSmsProviderList[]>([])
  const { run: getSmsProviderList, loading } = useRequest(async () => {
    try {
      const res = await SMS.getSmsProviderListApi()
      const { code, data } = res
      if (code === 200) {
        setSmsProviderList(data)
      }
    } catch (error) {}
  }, { manual: true })

  const addSmsProviderList = useRequest(
    async (params: SMS.ReqAddSmsProvider, onSuccess?: VoidFunction) => {
      try {
        const res = await SMS.addSmsProviderApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const updateSmsProviderList = useRequest(
    async (params: SMS.ReqUpdateSmsProvider, onSuccess?: VoidFunction) => {
      try {
        const res = await SMS.updateSmsProviderApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const changeSmsProviderStatus = useRequest(
    async (params: SMS.ReqChangeSmsProviderStatus, onSuccess?: VoidFunction) => {
      try {
        const res = await SMS.changeSmsProviderStatusApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const deleteSmsProvider = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await SMS.deleteSmsProviderApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  return {
    SmsProviderList,
    loading,
    getSmsProviderList,
    addSmsProviderList,
    updateSmsProviderList,
    deleteSmsProvider,
    changeSmsProviderStatus,
  }
}

export function useSmsTemplateApi() {
  const [total, setTotal] = useState(0)
  const [SmsTemplatePages, setSmsTemplatePages] = useState<SMS.ResSmsTemplatePages[]>([])
  const { run: getSmsTemplatePages, loading } = useRequest(async (params: SMS.ReqSmsTemplatePages) => {
    try {
      const res = await SMS.getSmsTemplatePagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setSmsTemplatePages(data.records)
      }
    } catch (error) {}
  }, { manual: true })

  const syncSmsTemplate = useRequest(async (onSuccess?: VoidFunction) => {
    try {
      const res = await SMS.syncSmsTemplateApi()
      if (res.code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, { manual: true })

  return {
    total,
    loading,
    SmsTemplatePages,
    getSmsTemplatePages,
    syncSmsTemplate,
  }
}
