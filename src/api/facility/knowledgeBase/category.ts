/*
 * @Author: linqibin
 * @Date: 2023-08-09 17:10:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:59:06
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, POSTENCODED } from '@/utils/request'

export enum KnowledgeBaseRepoType {
  ONLINE = 'ONLINE',
  DEVICE = 'DEVICE',
  REPAIR = 'REPAIR',
}

export type ReqKnowledgeBaseCategoryTree = {
  /** 知识库类型：ONLINE(在线）；DEVICE（设备）；REPAIR(维修） */
  repoType: `${KnowledgeBaseRepoType}`
}

export type ResKnowledgeBaseCategoryTree = {
  id: number
  repoType: `${KnowledgeBaseRepoType}`
  parentId: number
  parentName: string
  name: string
  purposeDesc: string
  children: ResKnowledgeBaseCategoryTree[]
}

/** 查询知识库数据分类树 */
export const getKnowledgeBaseCategoryTreeApi = (params: ReqKnowledgeBaseCategoryTree) => {
  return GET<ResKnowledgeBaseCategoryTree[]>(
    '/knowledgerepo/dataCatagory/getDataCatagoryTree',
    params,
  )
}

export type ReqAddKnowledgeBaseCategory = {
  repoType: `${KnowledgeBaseRepoType}`
  parentId: number
  name: string
  purposeDesc: string
  id?: number
}
/** 新增/编辑知识库分类接口 */
export const addKnowledgeBaseCategoryApi = (params: ReqAddKnowledgeBaseCategory) => {
  return POST('/knowledgerepo/dataCatagory/save', params)
}

export type ResKnowledgeBaseCategoryDetail = {
  id: number
  repoType: `${KnowledgeBaseRepoType}`
  parentId: number
  name: string
  purposeDesc: string
  parentName: string
}
/** 根据ID查询分类详情 */
export const getKnowledgeBaseCategoryDetailApi = (params: { id: number }) => {
  return GET<ResKnowledgeBaseCategoryDetail>('/knowledgerepo/dataCatagory/getById', params)
}

/** 删除知识库分类 */
export const deleteKnowledgeBaseCategoryApi = (params: { id: number }) => {
  return POSTENCODED('/knowledgerepo/dataCatagory/delete', params)
}
