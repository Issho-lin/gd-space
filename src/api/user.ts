/*
 * @Author: linqibin
 * @Date: 2021-12-20 18:43:22
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 08:53:20
 * @Description: 用户信息接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

export type PersonInfoType = {
  userId: number
  realName: string
  loginName: string
  headPhoto: string
  imagePath: string
  mobile: string
  email: string
  roleNames: string
  projectNames: string
  projectNum: number
  lastLoginTime: string
}

export type UpdatePassParams = {
  oldPass: string
  newPass: string
  confirmPass: string
}

export type UpdatePersonInfoParams = {
  realName?: string
  headPhoto?: string
}

export const fetchPersonInfoApi = () => {
  return GET<PersonInfoType>('/account/gdUser/personInfo')
}

export const dispatchUpdataPassApi = (params: UpdatePassParams) => {
  return POST('/account/gdUser/updatePass', params)
}

export const dispatchUpdatePersonInfoApi = (params: UpdatePersonInfoParams) => {
  return POST('/account/gdUser/upPersonInfo', params)
}
