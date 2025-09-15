/*
 * @Author: liuyue
 * @Date: 2023-06-14 14:08:30
 * @LastEditors: liuyue
 * @LastEditTime: 2023-06-16 15:11:52
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { GET, POST } from '@/utils/request'

/**查询资产编码规则 */
export const fetchAssetNumberRuleApi = () => {
  return GET('/facility/assetNumberRule/getRule')
}

export type updateNumberRule = {
  id: number
  rule: string[]
  serialNumber: string
}
/** 更新资产编码规则 */
export const updateNumberRuleApi = (params: updateNumberRule) => {
  return POST('/facility/assetNumberRule/updateRule', params)
}
