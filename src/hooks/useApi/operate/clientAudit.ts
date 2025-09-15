/*
 * @Author: linqibin
 * @Date: 2022-08-05 09:30:31
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 17:13:03
 * @Description: 住户审核api相关hooks
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { ClientAudit } from '@/api/operate'
import { ClientTypes, Genders } from '@/assets/define/const'
import { useRequest } from 'ahooks'
// import { AuditStatus } from '@/pages/operate/audit/const'
import { useState } from 'react'

export const AuditStatus = [
  {
    value: 0,
    label: '待审核',
  },
  {
    value: 1,
    label: '已通过',
  },
  {
    value: 2,
    label: '不通过',
  },
]

export function useClientAuditApi() {
  const [total, setTotal] = useState(0)
  const [clientApprove, setClientApprove] = useState<ClientAudit.ClientApproveType[]>([])
  const { run: fetchClientApprove, loading } = useRequest(async (params: ClientAudit.GetClientApproveParams) => {
    try {
      const res = await ClientAudit.fetchClientApproveApi(params)
      const { code, data } = res
      if (code === 200) {
        setClientApprove(
          data.records.map((item) => ({
            ...item,
            clientTypeName: ClientTypes.find((it) => it.value === item.clientType)?.label || '--',
            approveStatusName:
              AuditStatus.find((it) => it.value === item.approveStatus)?.label || '--',
            genderName: Genders.find((it) => it.value === item.gender)?.label || '--',
          })),
        )
        setTotal(data.total)
      }
    } catch (err) {}
  }, { manual: true })
  // 审核
  const { run: dispatchApproveClient, loading: confirmLoading } = useRequest(
    async (params: ClientAudit.ApproveClientParams, onSuccess?: () => void) => {
      try {
        const res = await ClientAudit.approveClientApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  // 审核记录
  const [approveLog, setApproveLog] = useState<ClientAudit.ApproveLogType[]>([])
  const { run: fetchApproveLog, loading: logLoading } = useRequest(async (params: { approveId: number }) => {
    try {
      const res = await ClientAudit.fetchApproveLogApi(params)
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        setApproveLog(
          data.map((item) => ({
            ...item,
            clientTypeName: ClientTypes.find((it) => it.value === item.clientType)?.label || '--',
            approveStatusName:
              AuditStatus.find((it) => it.value === item.approveStatus)?.label || '--',
            genderName: Genders.find((it) => it.value === item.gender)?.label || '--',
          })),
        )
      }
    } catch (err) {}
  }, { manual: true })
  return {
    total,
    clientApprove,
    fetchClientApprove,
    dispatchApproveClient,
    fetchApproveLog,
    approveLog,
    loading,
    confirmLoading,
    logLoading
  }
}
