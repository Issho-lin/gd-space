/*
 * @Author: liuyue
 * @Date: 2024-12-20 10:48:02
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-20 16:37:49
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

/**
 * 客户端-导出
 * @param params
 * @returns
 */
export const exportLincenseApi = () => {
  return POST('/account/license/export')
}

/**
 * 客户端-导入
 * @param params
 * @returns
 */
export const importLincenseApi = (params: { data: string }) => {
  return POST('/account/license/import', params)
}

/**
 * 客户端-校验license
 * @param params
 * @returns
 */
export const validLincenseApi = () => {
  return GET('/account/license/valid')
}

//获取系统配置
export const getSystemConfiguration = () => {
  return GET('/account/systemConfiguration/getSystemConfiguration')
}

export type ReqSystemConfiguration = {
  systemLogo: string
  systemName: string
  nodeType?: string
}
