/*
 * @Author: linqibin
 * @Date: 2023-07-05 09:42:07
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 17:41:05
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { WorkOrderCodeRule } from '@/api/facility'
import { useRequest } from 'ahooks'

export function useWorkOrderCodeRuleApi() {
  const [codeRulePages, setCodeRulePages] = useState<WorkOrderCodeRule.ResWorkCodingRule[]>([])
  const [total, setTotal] = useState(0)
  /** 获取工单编码规则 */
  const { run: getCodeRulePages, loading } = useRequest(async (params: PageType) => {
    try {
      const res = await WorkOrderCodeRule.getWorkCodingRulePagesApi(params)
      const { code, data } = res
      if (code === 200) {
        setCodeRulePages(data.records ?? [])
        setTotal(data.total ?? 0)
      }
    } catch (error) {}
  }, { manual: true })

  /** 新增工单编码 */
  const addCodeRule = useRequest(
    async (params: WorkOrderCodeRule.ReqAddWorkCodingRule, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderCodeRule.addWorkCodingRuleApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
      return false
    },
    { manual: true }
  )

  /** 编辑工单编码 */
  const updateCodeRule = useRequest(
    async (params: WorkOrderCodeRule.ReqUpdateWorkCodingRule, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderCodeRule.updateWorkCodingRuleApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
      } catch (error) {}
      return false
    },
    { manual: true }
  )

  const [workCodeRule, setWorkCodeRule] = useState<WorkOrderCodeRule.ResWorkCodingRule>()
  /** 获取工单编码规则详情 */
  const getWorkCodeRule = useCallback(async (params: WorkOrderCodeRule.ReqWorkCodingRule) => {
    try {
      const res = await WorkOrderCodeRule.getWorkCodingRuleApi(params)
      const { code, data } = res
      if (code === 200) {
        setWorkCodeRule(data)
        return data
      }
    } catch (error) {}
  }, [])

  return {
    loading,
    getCodeRulePages,
    codeRulePages,
    total,
    addCodeRule,
    updateCodeRule,
    workCodeRule,
    getWorkCodeRule,
  }
}
