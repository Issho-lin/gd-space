/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-27 14:11:48
 * @Description: 登录api相关hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { LicenseApi, Login } from '@/api'
import Cache from '@/utils/cache'
import { AES } from '@/utils/crypto'
import { useNavigate } from 'react-router-dom'
import type { LoginParams } from '@/api/login'
import { useUserResStore, useUserStore } from '@store/user'
import { useRequest } from 'ahooks'
import useLinkRes from '../useLinkRes'
import dayjs from 'dayjs'

export function useLogin() {
  const navigate = useNavigate()

  const { setUserId, setUserType } = useUserStore()
  const getUserRes = useUserResStore((state) => state.getUserRes)
  const { onLink } = useLinkRes({ hasBi: false })

  const [img, setImg] = useState('')
  const [uuId, setuuId] = useState('')
  const loginCode = useCallback(async () => {
    try {
      const res = await Login.loginCodeApi()
      if (res) {
        setImg(`data:image/png;base64,${res.img}`)
        setuuId(res.uuId)
      }
    } catch (err) {}
  }, [])
  const { run: login, loading } = useRequest(
    async (param: LoginParams, success?: () => void) => {
      try {
        const res = await Login.loginApi(param)
        const { access_token, userId, userType, code } = res
        if (code === -1) {
          loginCode()
        } else if (access_token) {
          setUserId(userId)
          setUserType(userType)
          Cache.set('access_token', AES.encrypt(access_token))
          // navigate('/shwy/monitor-project?full=1')

          const lastLoginTime = Cache.get('last', 'gd_')
          if (!lastLoginTime) {
            navigate('/welcome')
          } else {
            const data = await getUserRes()
            onLink(data.resMenu)
          }
          Cache.set('last', dayjs().format('YYYY/MM/DD HH:mm:ss'), 'gd_')
          success?.()
        }
      } catch (err) {}
    },
    { manual: true },
  )
  return {
    img,
    uuId,
    login,
    loginCode,
    loading,
  }
}

export function useThirdpartyLogin() {
  const { runAsync: thirdpartyLoginAuthorize, data: redirectUrl } = useRequest(
    async (params: Login.ReqThirdpartyLoginAuthorize) => {
      const res = await Login.thirdpartyLoginAuthorizeApi(params)
      if (res.code === 200) {
        return res.data
      }
      return ''
    },
    { manual: true },
  )

  return {
    thirdpartyLoginAuthorize,
    redirectUrl,
  }
}

export function useLincenseApi() {
  const exportLincense = useCallback(async () => {
    try {
      const res: any = await LicenseApi.exportLincenseApi()
      const { code, data } = res
      if (code === 200 && data) {
        const blob = new Blob([data?.data || ''], {
          type: 'application/json',
        })
        const url = URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download =
          'machine_code_' + dayjs()?.endOf('day')?.set('millisecond', 0)?.valueOf() + '.json'
        a.rel = 'noopener'
        a.click()
        URL.revokeObjectURL(url)
      }
    } catch (err) {}
  }, [])

  const importLincense = useCallback(async (params: { data: string }, onSuccess?: () => void) => {
    try {
      const res = await LicenseApi.importLincenseApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (err) {}
  }, [])

  const validLincense = useCallback(async (onSuccess?: (v) => void) => {
    try {
      const res = await LicenseApi.validLincenseApi()
      const { code } = res
      if (code === 200) {
        onSuccess?.(res.data)
      }
    } catch (err) {}
  }, [])

  return {
    exportLincense,
    importLincense,
    validLincense,
  }
}
