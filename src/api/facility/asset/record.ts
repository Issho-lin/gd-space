/*
 * @Author: linqibin
 * @Date: 2023-06-20 10:35:46
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-20 10:39:44
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type ReqAdjustRecord = PageType

export type ResAdjustRecord = {
  id: number
  module: string
  remarks: string
  oldContent: string
  newContent: string
  createTime: number
}
/** 分页查询调整记录 */
export const getAdjustRecordPageApi = (params: ReqAdjustRecord) => {
  return GET<{
    total: number
    records: ResAdjustRecord[]
  }>('/facility/opRecord/getPage', params)
}
