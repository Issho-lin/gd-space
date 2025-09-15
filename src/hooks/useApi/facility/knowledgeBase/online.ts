import { KnowledgeBaseOnline } from '@/api/facility'
import { useRequest } from 'ahooks'
import { useCallback, useState } from 'react'

export function useKnowledgeBaseOnlineApi() {
  const addOnlineKnowledgeBase = useRequest(
    async (params: KnowledgeBaseOnline.ReqAddOnlineKnowledgeBase, onSuccess?: VoidFunction) => {
      try {
        const res = await KnowledgeBaseOnline.addOnlineKnowledgeBaseApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const editOnlineKnowledgeBase = useRequest(
    async (params: KnowledgeBaseOnline.ReqEditOnlineKnowledgeBase, onSuccess?: VoidFunction) => {
      try {
        const res = await KnowledgeBaseOnline.editOnlineKnowledgeBaseApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const downloadOnlineKnowledgeBase = useCallback(async (params: { id: number }) => {
    try {
      const res = await (<any>KnowledgeBaseOnline.downloadOnlineKnowledgeBaseApi(params))
      console.log(res)
      return res
    } catch (error) {}
  }, [])

  const [functionCodeMap, setFunctionCodeMap] = useState<Map<number, string[]>>(new Map())

  const getOnlineKnowledgeBaseAuth = useCallback(async () => {
    try {
      const res = await KnowledgeBaseOnline.getOnlineKnowledgeBaseAuthApi()
      const { code, data } = res
      if (code === 200 && data) {
        setFunctionCodeMap((pre) => {
          Object.entries(data).forEach(([key, value]) => {
            pre.set(Number(key), value)
          })
          return new Map(pre)
        })
      }
    } catch (error) {}
  }, [])

  return {
    addOnlineKnowledgeBase,
    editOnlineKnowledgeBase,
    downloadOnlineKnowledgeBase,
    getOnlineKnowledgeBaseAuth,
    functionCodeMap,
  }
}

export function useKnowledgeBaseOnlineAuthApi() {
  const [knowledgeBaseCategoryUserGroup, setKnowledgeBaseCategoryUserGroup] = useState<
    KnowledgeBaseOnline.ResKnowledgeBaseCategoryUserGroup[]
  >([])
  const getKnowledgeBaseCategoryUserGroup = useCallback(async (params: { catagoryId: number }) => {
    try {
      const res = await KnowledgeBaseOnline.getKnowledgeBaseCategoryUserGroupApi(params)
      const { code, data } = res
      if (code === 200) {
        setKnowledgeBaseCategoryUserGroup(data)
      }
    } catch (error) {}
  }, [])

  const addKnowledgeBaseCategoryUserGroup = useRequest(
    async (
      params: KnowledgeBaseOnline.ReqAddKnowledgeBaseCategoryUserGroup,
      onSuccess?: VoidFunction,
    ) => {
      try {
        const res = await KnowledgeBaseOnline.addKnowledgeBaseCategoryUserGroupApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  const deleteKnowledgeBaseCategoryUserGroup = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await KnowledgeBaseOnline.deleteKnowledgeBaseCategoryUserGroupApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  const [userGroupUserList, setUserGroupUserList] = useState<
    KnowledgeBaseOnline.ResKnowledgeBaseUserGroupUser[]
  >([])

  const getKnowledgeBaseUserGroupUser = useCallback(async (params: { userGroupId: number }) => {
    try {
      const res = await KnowledgeBaseOnline.getKnowledgeBaseUserGroupUserApi(params)
      const { code, data } = res
      if (code === 200) {
        setUserGroupUserList(data)
      }
    } catch (error) {}
  }, [])

  const setKnowledgeBaseUserGroupAuth = useRequest(
    async (
      params: KnowledgeBaseOnline.ReqAetKnowledgeBaseUserGroupAuth,
      onSuccess?: VoidFunction,
    ) => {
      try {
        const res = await KnowledgeBaseOnline.setKnowledgeBaseUserGroupAuthApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  return {
    knowledgeBaseCategoryUserGroup,
    getKnowledgeBaseCategoryUserGroup,
    addKnowledgeBaseCategoryUserGroup,
    deleteKnowledgeBaseCategoryUserGroup,
    getKnowledgeBaseUserGroupUser,
    userGroupUserList,
    setKnowledgeBaseUserGroupAuth,
  }
}
