import { MobileFeedback } from '@/api/facility'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useAppFeedbackApi() {
  const [total, setTotal] = useState(0)
  const [feedbackList, setFeedbackList] = useState<MobileFeedback.ResAppFeedbackPages[]>([])
  const { run: getFeedbackPages, loading } = useRequest(async (params: MobileFeedback.ReqAppFeedbackPages) => {
    try {
      const res = await MobileFeedback.getAppFeedbackPagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setFeedbackList(data.records)
      }
    } catch (error) {}
  }, { manual: true })

  const deleteFeedback = useCallback(async (params: { id: string }, onSuccess?: VoidFunction) => {
    try {
      const res = await MobileFeedback.deleteAppFeedbackApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    } catch (error) {}
  }, [])

  const addFeedback = useRequest(
    async (params: MobileFeedback.ReqSubmitFeedback, onSuccess?: VoidFunction) => {
      try {
        const res = await MobileFeedback.submitFeedbackApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const exportFeedback = useRequest(async () => {
    try {
      const res = await (<any>MobileFeedback.exportFeedbackApi())
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  return {
    total,
    loading,
    feedbackList,
    getFeedbackPages,
    deleteFeedback,
    addFeedback,
    exportFeedback,
  }
}
