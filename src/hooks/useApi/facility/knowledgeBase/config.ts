/*
 * @Author: linqibin
 * @Date: 2023-08-15 17:05:47
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-27 11:41:47
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { KnowledgeBaseConfig } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useKnowledgeBaseConfigApi() {
  const [roles, setRoles] = useState<string[]>([])
  const getRolesForCurrentUser = useCallback(
    async (params: KnowledgeBaseConfig.ReqRolesForCurrentUser) => {
      try {
        const res = await KnowledgeBaseConfig.getRolesForCurrentUserApi(params)
        const { code, data } = res
        if (code === 200) {
          setRoles(data)
        }
      } catch (error) {}
    },
    [],
  )
  return {
    getRolesForCurrentUser,
    roles,
  }
}

export function useSetKnowledgeBaseConfigApi() {
  const saveKnowledgeConfig = useRequest(
    async (params: KnowledgeBaseConfig.ReqSaveKnowledgeConfig[], onSuccess?: VoidFunction) => {
      try {
        const res = await KnowledgeBaseConfig.saveKnowledgeConfigApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const [knowledgeConfig, setKnowledgeConfig] = useState<
    KnowledgeBaseConfig.ReqSaveKnowledgeConfig[]
  >([])
  const getKnowledgeConfig = useCallback(async () => {
    try {
      const res = await KnowledgeBaseConfig.getKnowledgeConfigApi()
      const { code, data } = res
      if (code === 200) {
        setKnowledgeConfig(data)
      }
    } catch (error) {}
  }, [])

  return {
    saveKnowledgeConfig,
    knowledgeConfig,
    getKnowledgeConfig,
  }
}
