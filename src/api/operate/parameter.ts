/*
 * @Author: liuyue
 * @Date: 2023-04-20 15:21:13
 * @LastEditors: liuyue
 * @LastEditTime: 2023-04-20 17:25:45
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type parameterParams = {
  pageNum: number
  pageSize: number
  paramName?: string
}

// 分页查询
export const fetchSceneParameterApi = (params: parameterParams) => {
  return GET('/operation/sceneParameterConfig/page', params)
}

export type saveparameterParams = {
  id?: number
  paramCode: number
  paramName: string
  paramType: number
  paramDesc?: string
}

// 新增/编辑参数
export const saveSceneParameterApi = (params: saveparameterParams) => {
  return POST('/operation/sceneParameterConfig/save', params)
}

// 删除
export const deleteSceneParameterApi = (params: { id: number }) => {
  return GET('/operation/sceneParameterConfig/remove', params)
}
