/*
 * @Author: linqibin
 * @Date: 2023-08-08 14:24:19
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-08 14:26:18
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type ResUserInfo = {
  employeeId: number
  employeeCode: string
  employeeName: string
  mobile: string
  userId: number
}

export const getOneByUserIdApi = (userId: number) => {
  return GET<ResUserInfo>('/account/employee/getOneByUserId', { userId })
}
