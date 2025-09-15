import { DispatchDuty } from '@/api/dispatch'
import { useRequest } from 'ahooks'

export function useDutyApi() {
  const {
    run: getDutyPersonPages,
    data: { total = 0, data: dutyPersonPages = [] } = {},
    loading: pageLoading,
  } = useRequest(
    async (params: DispatchDuty.ReqDutyPersonPage) => {
      const res = await DispatchDuty.getDutyPersonPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const { run: addDutyPerson, loading: addLoading } = useRequest(
    async (params: DispatchDuty.ReqAddDutyPerson, onSuccess?: VoidFunction) => {
      const res = await DispatchDuty.addDutyPersonApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateDutyPerson, loading: updateLoading } = useRequest(
    async (params: DispatchDuty.ReqUpdateDutyPerson, onSuccess?: VoidFunction) => {
      const res = await DispatchDuty.updateDutyPersonApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteDutyPerson } = useRequest(
    async (params: DispatchDuty.ReqDeleteDutyPerson, onSuccess?: VoidFunction) => {
      const res = await DispatchDuty.deleteDutyPersonApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
      return res.code
    },
    { manual: true },
  )

  return {
    getDutyPersonPages,
    total,
    dutyPersonPages,
    pageLoading,
    addDutyPerson,
    addLoading,
    updateDutyPerson,
    updateLoading,
    deleteDutyPerson,
  }
}
