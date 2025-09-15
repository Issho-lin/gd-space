/*
 * @Author:liuyue
 * @Date: 2023-07-05 11:41:31
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-10 16:36:20
 * @Description: 基础设置
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

/** 查询 */
export const fetchBasicPagesApi = () => {
  return GET('/facility/storehouse/storeHouseBasicSettings/info')
}

export type UpdataBasic = {
  approveTimeoutAutoShutdown: number
  approveTimeoutTime?: string
  suitScene?: string
  approvalList: any[]
  id: number
  zeroStockReqAppDisplay: number
}
/** 修改 */
export const updataBasicApi = (params: UpdataBasic) => {
  return POST('/facility/storehouse/storeHouseBasicSettings/update', params)
}
