/*
 * @Author: linqibin
 * @Date: 2022-01-17 14:41:53
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-23 17:48:07
 * @Description: 门禁授权api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { AccessAuth } from '@/api/community'
import { useCallback, useState } from 'react'
import {
  Genders,
  AuthUserTypes,
  AuthorizationMethod,
  CredentialsTypes,
} from '@/assets/define/const'
import { ClientRegisterType } from '../../setting/platform/resident'
import { useRequest } from 'ahooks'
// import { ClientRegisterType } from '@/pages/community/access/auth/const'

export function useAccessAuthUserApi() {
  const [userInfo, setUserInfo] = useState<AccessAuth.UserInfoType>()
  const fetchUserInfo = useCallback(async (params: { id: number }, type: AccessAuth.UserType) => {
    try {
      let dispatch = AccessAuth.fetchClientInfoApi
      switch (type) {
        case 'staff':
          dispatch = AccessAuth.fetchStaffInfoApi
          break
        case 'temporary':
          dispatch = AccessAuth.fetchTemporaryInfoApi
          break
        case 'enterpriseStaff':
          dispatch = AccessAuth.fetchEnterpriseStaffInfoApi
          break
        default:
          break
      }
      const res = await dispatch(params)
      const { code, data } = res

      if (code === 200) {
        setUserInfo({
          ...data,
          genderName: Genders.find((item) => item.value === data.gender)?.label,
          userTypeName: AuthUserTypes.find((item) => item.value === data.userType)?.label,
          registerTypeName: ClientRegisterType.find((item) => item.value === data.registerType)
            ?.label,
          clientCertificateTypeName: CredentialsTypes.find(
            (item) => item.value === data.userCertificateType,
          )?.label,
        })
        return data
      }
    } catch (err) {}
  }, [])
  const dispatchUploadAuthAvatar = useCallback(
    async (params: AccessAuth.UploadAuthAvatarParams, onSuccess?: () => void) => {
      try {
        const res = await AccessAuth.uploadAuthAvatarApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  return {
    userInfo,
    fetchUserInfo,
    dispatchUploadAuthAvatar,
  }
}

export function useAccessAuthDeviceApi() {
  const [deviceList, setDeviceList] = useState<AccessAuth.DeviceInfoType[]>([])
  const [total, setTotal] = useState(0)
  const { run: fetchDeviceInfo, loading } = useRequest(
    async (params: AccessAuth.FetchDeviceParams) => {
      try {
        const res = await AccessAuth.fetchDeviceInfoApi(params)
        const { code, data } = res
        if (code === 200) {
          setDeviceList(
            data.data.map((item) => ({
              ...item,
              key: item.devId,
              authorizationMethodName: AuthorizationMethod.find(
                (o) => o.value === item.authorizationMethod,
              )?.label,
            })),
          )
          setTotal(data.total)
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const { runAsync: dispatchAddAuthorize, loading: confirmLoading } = useRequest(
    async (params: AccessAuth.AddAuthorizeParams, onSuccess?: () => void) => {
      try {
        const res = await AccessAuth.addAuthorizeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  const dispatchDeleteAuthorize = useCallback(
    async (params: AccessAuth.AuthorizeParams, onSuccess?: () => void) => {
      try {
        const res = await AccessAuth.deleteAuthorizeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )
  const { runAsync: dispatchAddFaceAuthorize, loading: addFaceLoading } = useRequest(
    async (params: AccessAuth.AuthorizeParams, onSuccess?: () => void) => {
      try {
        const res = await AccessAuth.addFaceAuthorizeApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  return {
    deviceList,
    total,
    fetchDeviceInfo,
    dispatchAddAuthorize,
    dispatchDeleteAuthorize,
    dispatchAddFaceAuthorize,
    loading,
    confirmLoading,
    addFaceLoading,
  }
}
