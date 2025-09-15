/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-02 14:29:33
 * @Description: 登录相关接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { POSTENCODED, GET, POST } from '@/utils/request'

type LoginType = {
  access_token: string
  expires_in: number
  code: number
  userId: number
  userType: number
}

type LoginCodeType = {
  img: string
  uuId: string
}

export type LoginParams = {
  username: string
  access: string
  uuId: string
  imageCode: string
}

export const loginApi = (params: LoginParams) => {
  const res: LoginType = POSTENCODED('/authcent/auth2/oauth/token', {
    ...params,
    grant_type: 'web',
  }) as any
  return res
}

export const loginCodeApi = () => {
  const res: LoginCodeType = GET('/authcent/auth2/image/code') as any
  return res
}

export type ReqThirdpartyLoginAuthorize = {
  client_id?: string
  scope?: string
  response_type?: string
  redirect_url?: string
}
export const thirdpartyLoginAuthorizeApi = (params: ReqThirdpartyLoginAuthorize) => {
  return GET<string>('/authcent/auth2/auth/authorize', params)
}

export type ReqLogin = {
  username: string
  access: string
  grant_type: 'app_password'
}

export const appLoginApi = (params: ReqLogin) => {
  return POSTENCODED('/authcent/auth2/oauth/token', params)
}
