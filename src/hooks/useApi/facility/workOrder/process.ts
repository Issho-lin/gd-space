/*
 * @Author: linqibin
 * @Date: 2023-07-13 16:53:21
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-20 17:30:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { WorkOrderProcess } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useEmployeeUser() {
  const [employeeUser, setEmployeeUser] = useState<WorkOrderProcess.ResEmployeeUser[]>([])

  const getEmployeeUser = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await WorkOrderProcess.getEmployeeUserByIdApi(params)
      const { code, data } = res
      if (code === 200) {
        setEmployeeUser(data)
      }
    } catch (error) {}
  }, [])

  return {
    employeeUser,
    getEmployeeUser,
  }
}

export function useFowardUser() {
  const [forwardUser, setForwardUser] = useState<WorkOrderProcess.ResEmployeeUser[]>([])

  const getForwardUser = useCallback(async (params: WorkOrderProcess.ReqForwardUser) => {
    try {
      const res = await WorkOrderProcess.getForwardUserByIdApi(params)
      const { code, data } = res
      if (code === 200) {
        setForwardUser(data)
      }
    } catch (error) {}
  }, [])

  return {
    forwardUser,
    getForwardUser,
  }
}

export function useCompleteTask() {
  const dispatchCompleteTask = useRequest(
    async (params: WorkOrderProcess.ReqCompleteTask, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderProcess.completeTaskApi(params)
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
  return {
    dispatchCompleteTask,
  }
}

export function useFlowConfigApi() {
  const [flowConfigData, setFlowConfigData] = useState<WorkOrderProcess.ReqSaveFlowConfig>()
  /** 获取流程配置信息 */
  const getFlowConfig = useCallback(async (params: WorkOrderProcess.ReqFlowConfig) => {
    try {
      const res = await WorkOrderProcess.getFlowConfigApi(params)
      const { code, data } = res
      if (code === 200) {
        setFlowConfigData(data)
      }
    } catch (error) {}
  }, [])

  /** 保存/发布流程配置 */
  const saveFlowConfig = useRequest(
    async (params: WorkOrderProcess.ReqSaveFlowConfig, onSuccess?: VoidFunction) => {
      try {
        const res = await WorkOrderProcess.saveFlowConfigApi(params)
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

  return {
    flowConfigData,
    getFlowConfig,
    saveFlowConfig,
  }
}
