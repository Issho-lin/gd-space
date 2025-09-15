import { LightingAlarm } from '@/api/lighting'
import { useRequest } from 'ahooks'
import { useState } from 'react'

export function useLightingDeviceApi() {
  const [total, setTotal] = useState(0)
  const [lightingAlarmPages, setLightingAlarmPages] = useState([])

  /** 故障告警-分页 */
  const { run: fetchLightingAlarmPages, loading } = useRequest(async (params: LightingAlarm.LightingWarningPage) => {
    try {
      const res: any = await LightingAlarm.fetchLightingWarningPageApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setLightingAlarmPages(data.data)
      }
    } catch (error) {}
  }, { manual: true })

  /** 消警处理 */
  const dispatchRemoveLightingWarning = useRequest(
    async (params: { warningId: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await LightingAlarm.removeLightingWarningApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )
  return {
    total,
    loading,
    lightingAlarmPages,
    fetchLightingAlarmPages,
    dispatchRemoveLightingWarning,
  }
}
