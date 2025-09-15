import { EnergyApproval } from '@/api/energy'
import { useRequest } from 'ahooks'

export function useApprovalApi() {
  const {
    run: getApprovalPages,
    loading: pagesLoading,
    data: { total = 0, data: approvalPages = [] } = {},
  } = useRequest(
    async (params: EnergyApproval.ReqApprovalPages) => {
      const res = await EnergyApproval.getApprovalPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, data: [] }
    },
    { manual: true },
  )

  const {
    run: getApprovalInfo,
    loading: infoLoading,
    data: approvalInfo,
  } = useRequest(
    async (params: EnergyApproval.ReqApprovalInfo) => {
      const res = await EnergyApproval.getApprovalInfoApi(params)
      if (res.code === 200) {
        return res.data
      }
      return null
    },
    { manual: true },
  )

  const { run: getApprovalLog, data: approvalLogs } = useRequest(
    async (params: { approvalId: number }) => {
      const res = await EnergyApproval.getApprovalLogApi(params)
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const { runAsync: approveOperation, loading: confirmLoading } = useRequest(
    async (params: EnergyApproval.ReqApprovalOperation, onSuccess?: VoidFunction) => {
      const res = await EnergyApproval.approveOperationApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: approvalRevoke, loading: revokeLoading } = useRequest(
    async (params: { approvalId: number }, onSuccess?: VoidFunction) => {
      const res = await EnergyApproval.approvalRevokeApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )
  return {
    getApprovalPages,
    pagesLoading,
    total,
    approvalPages,
    getApprovalInfo,
    infoLoading,
    approvalInfo,
    getApprovalLog,
    approvalLogs,
    approveOperation,
    confirmLoading,
    approvalRevoke,
    revokeLoading,
  }
}
