/*
 * @Author: liuyue
 * @Date: 2023-04-20 15:21:13
 * @LastEditors: liuyue
 * @LastEditTime: 2023-04-21 15:29:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET } from '@/utils/request'

export type runLogPageParams = {
  pageNum: number
  pageSize: number
  projectId?: number
  sceneId?: number
  startTriggerTime?: string
  endTriggerTime?: string
}

// 分页查询
export const fetchRunLogPageApi = (params: runLogPageParams) => {
  return GET('/operation/runLog/page', params)
}

// 详情
export const fetchRunLogDetailApi = (params: { logId: string }) => {
  return GET('/operation/runLog/detail', params)
}
