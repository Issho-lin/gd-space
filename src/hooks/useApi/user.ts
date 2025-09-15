/*
 * @Author: linqibin
 * @Date: 2021-12-20 18:46:29
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-13 11:05:33
 * @Description: 用户信息api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { User } from '@/api'

export function useFetchUserInfoApi() {
  const [userInfo, setUserInfo] = useState<User.PersonInfoType>()
  const [loginName, setLoginName] = useState('')
  const [headPhoto, setHeadPhoto] = useState('')
  const [roleNames, setRoleNames] = useState<string[]>([])
  const [projectNames, setProjectNames] = useState<string[]>([])
  const [loginTime, setLoginTime] = useState('')
  const fetchUserInfo = useCallback(async () => {
    try {
      const res = await User.fetchPersonInfoApi()
      const { code, data } = res
      if (code === 200) {
        setUserInfo(data)
        setLoginName(data.loginName)
        setHeadPhoto(data.headPhoto ? data.imagePath + data.headPhoto : '')
        setRoleNames(data.roleNames?.split(',') || [])
        setProjectNames(data.projectNames?.split(',') || [])
        setLoginTime(data.lastLoginTime)
      }
    } catch (err) {}
  }, [])
  return {
    loginName,
    headPhoto,
    loginTime,
    userInfo,
    roleNames,
    projectNames,
    fetchUserInfo,
    setHeadPhoto,
  }
}

export function useDispatchUpdatePassApi() {
  const dispatchUpdatePass = useCallback(
    async (params: User.UpdatePassParams, onSuccess?: () => void) => {
      try {
        const res = await User.dispatchUpdataPassApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    dispatchUpdatePass,
  }
}

export function useDispatchUpdatePersonInfoApi() {
  const dispatchUpdatePersonInfo = useCallback(
    async (params: User.UpdatePersonInfoParams, onSuccess?: () => void) => {
      try {
        const res = await User.dispatchUpdatePersonInfoApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    dispatchUpdatePersonInfo,
  }
}
