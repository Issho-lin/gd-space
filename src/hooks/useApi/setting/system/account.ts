/*
 * @Author: linqibin
 * @Date: 2021-11-29 10:11:32
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-02 17:42:05
 * @Description: 账号管理api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useMemo, useState } from 'react'
import { Account } from '@/api/setting'
import Color from '@/utils/color'
import { useRequest } from 'ahooks'

export function useAccountApi() {
  const [total, setTotal] = useState(0)
  const [accountList, setAccountList] = useState<Account.ListType[]>([])
  const [accountRoles, setAccountRoles] = useState<any[]>([])
  const { run: fetchAccountList, loading } = useRequest(
    async (params: Account.FetchListParams) => {
      try {
        const res = await Account.fetchAccountListApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotal(data.total)
          setAccountList(
            data.data.map((item) => ({
              key: item.userId,
              color: Color.Rgba(1),
              ...item,
            })),
          )
        }
      } catch (err) {}
    },
    { manual: true },
  )

  const { run: dispatchAddOrUpdateAccount, loading: confirmLoading } = useRequest(
    async (params: Account.AddOrUpdateParams, onSuccess?: () => void) => {
      try {
        let dispatch = Account.dispatchAddAccountApi
        if (params.userId) {
          dispatch = Account.dispatchUpdateAccountApi
        }
        const res = await dispatch(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
          return true
        }
        return false
      } catch (err) {}
    },
    { manual: true },
  )

  const dispatchInvokeAccount = useCallback(
    async (params: Account.InvokeParams, config?: { onSuccess?: () => void }) => {
      try {
        const res = await Account.dispatchInvokeAccountApi(params)
        const { code } = res
        if (code === 200) {
          config?.onSuccess?.()
          return true
        }
        return false
      } catch (err) {}
    },
    [],
  )

  const { run: dispatchResetAccountPass, loading: resetLoading } = useRequest(
    async (params: { userId: number }) => {
      try {
        const res = await Account.dispatchResetAccountPassApi(params)
        const { code } = res
        if (code === 200) {
          return true
        }
        return false
      } catch (err) {}
    },
    { manual: true },
  )

  const fetchAccountRoles = useCallback(async () => {
    try {
      const res = await Account.fetchAccountRolesApi()
      const { code, data } = res
      if (code === 200) {
        setAccountRoles(
          data.map((item) => ({
            value: item.roleId,
            label: item.roleName,
            code: item.roleCode,
          })),
        )
      }
    } catch (err) {}
  }, [])

  const fetchAccountDetail = useCallback(async (params: Account.FetchDetailParams) => {
    try {
      const res = await Account.fetchAccountDetailApi(params)
      return res.data
    } catch (err) {}
  }, [])

  return {
    total,
    accountList,
    accountRoles,
    fetchAccountList,
    fetchAccountRoles,
    dispatchAddOrUpdateAccount,
    dispatchInvokeAccount,
    dispatchResetAccountPass,
    fetchAccountDetail,
    loading,
    confirmLoading,
    resetLoading,
  }
}

export function useOrgUser() {
  const [userList, setUserList] = useState<Account.BasicUserType[]>([])
  const fetchUserByOrgIds = useCallback(async (params: { orgIds: string }) => {
    try {
      const res = await Account.fetchUserByOrgIdsApi(params)
      const { code, data } = res
      if (code === 200) {
        setUserList(data)
        return data
      }
    } catch (error) {}
  }, [])
  const userOptions = useMemo(() => {
    return userList.map((item) => ({
      label: item.userName,
      value: item.userId,
      extra: item.mobile,
    }))
  }, [userList])
  return {
    userList,
    setUserList,
    fetchUserByOrgIds,
    userOptions,
  }
}
