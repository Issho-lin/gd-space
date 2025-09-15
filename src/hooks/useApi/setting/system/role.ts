/*
 * @Author: linqibin
 * @Date: 2021-11-29 18:33:57
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-19 10:01:53
 * @Description: 角色配置api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Role } from '@/api/setting'
import { buildOrgTree, buildMenuTree } from '@/utils/format'
import { useRequest } from 'ahooks'
import { getAllTreeNode } from '@/utils/tree'

const reconcile = (data: any, list: any[], key: string) => {
  if (!Array.isArray(data) || !data.length) {
    return
  }
  for (let i = 0; i < data.length; i++) {
    const item = data[i]
    if (item.checked) {
      if (key === 'org') {
        list.push({
          label: item[`${key}Name`],
          value: item[`${key}Id`],
        })
      } else {
        list.push(item[`${key}Id`])
      }
    }
    reconcile(item.children, list, key)
  }
}

// const reconcileBackfillRes = (data: any, list: any[]) => {
//   if (!Array.isArray(data) || !data.length) {
//     return
//   }
//   for (const item of data) {
//     if (item.checked) {
//       list.push(item.resId)
//     }
//     reconcileBackfillRes(item.children, list)
//   }
// }

export function useRoleApi() {
  const [roleList, setRoleList] = useState<Role.ListType[]>([])
  const [total, setTotal] = useState(0)
  const [authOrg, setAuthOrg] = useState<any[]>([])
  const [authRes, setAuthRes] = useState<any[]>([])
  const [appAuthRes, setAppAuthRes] = useState<any[]>([])
  const [allResIds, setAllResIds] = useState<string[]>([])
  const [allAppResIds, setAllAppResIds] = useState<string[]>([])
  const [authProj, setAuthProj] = useState<any[]>([])

  const { run: fetchRoleList, loading } = useRequest(
    async (params: Role.FetchListParams) => {
      try {
        const res = await Role.fetchRoleListApi(params)
        const { code, data } = res
        if (code === 200) {
          setRoleList(
            data.data.map((item) => ({
              ...item,
              key: item.roleId,
            })),
          )
          setTotal(data.total)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const fetchRoleAuthRes = useCallback(async (params?: Role.FetchAuthResParams) => {
    try {
      const res = await Role.fetchRoleAuthResApi(params)
      const { code, data } = res
      if (code === 200) {
        setAuthOrg(buildOrgTree(data.authOrg))
        setAuthRes(buildMenuTree(data.authRes))
        setAppAuthRes(buildMenuTree(data.appAuthRes))

        setAllResIds(getAllTreeNode(data.authRes).map((item) => item.resId))
        setAllAppResIds(getAllTreeNode(data.appAuthRes).map((item) => item.resId))

        const organIds: any[] = []
        const resIds: any[] = []
        const appResIds: any[] = []
        // const backfillRes: any[] = []
        if (params?.roleId) {
          reconcile(data.authOrg, organIds, 'org')
          reconcile(data.authRes, resIds, 'res')
          reconcile(data.appAuthRes, appResIds, 'res')
          // reconcileBackfillRes(data.authRes, backfillRes)
        }
        return {
          organIds,
          resIds,
          appResIds,
          // backfillRes,
        }
      }
    } catch (err) {
      console.log(err)
    }
  }, [])
  const fetchRoleAuthProject = useCallback(async (params: Role.FetchAuthProjParams) => {
    try {
      const res = await Role.fetchRoleAuthProjectApi(params)
      const { code, data } = res
      if (code === 200) {
        setAuthProj(
          data.authProj.map((item) => ({
            key: item.projectId,
            title: item.projectName,
            value: item.projectId,
          })),
        )
        const projectIds: any[] = []
        if (params?.roleId) {
          data.authProj.forEach((item) => {
            if (item.checked) {
              projectIds.push(item.projectId)
            }
          })
        }
        return {
          projectIds,
        }
      }
    } catch (err) {}
  }, [])
  const { run: dispatchAddOrUpdateRole, loading: confirmLoading } = useRequest(
    async (params: Role.AddOrUpdateParams, onSuccess?: () => void) => {
      try {
        let dispatch = Role.dispatchAddRoleApi
        if (params.roleId) {
          dispatch = Role.dispatchUpdateRoleApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const dispatchDeleteRole = useCallback(
    async (params: Role.DeleteParams, onSuccess?: () => void) => {
      try {
        const res = await Role.dispatchDeleteRoleApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  return {
    total,
    roleList,
    authOrg,
    authRes,
    appAuthRes,
    authProj,
    fetchRoleList,
    fetchRoleAuthRes,
    fetchRoleAuthProject,
    dispatchAddOrUpdateRole,
    dispatchDeleteRole,
    loading,
    confirmLoading,
    allAppResIds,
    allResIds,
  }
}
