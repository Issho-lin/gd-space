/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-05 10:58:53
 * @Description: 登录凭证hook
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
// import Cookies from 'js-cookie'
import Cache from '@/utils/cache'

export default function useAuth() {
  const { userId, userType } = Cache.get('user') ?? {}
  return {
    isLogin: Cache.get('access_token'),
    userId,
    // 0是超管
    userType,
  }
}
