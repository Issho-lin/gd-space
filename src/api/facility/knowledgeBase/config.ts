/*
 * @Author: linqibin
 * @Date: 2024-01-18 11:28:34
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-07 09:49:46
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { GET, POST } from '@/utils/request'
import type { KnowledgeBaseRepoType } from './category'

export type ReqRolesForCurrentUser = {
  repoType: `${KnowledgeBaseRepoType}`
}

export type ResRolesForCurrentUser = {}

/** 获取当前用户的知识库角色 */
export const getRolesForCurrentUserApi = (params: ReqRolesForCurrentUser) => {
  return GET<string[]>('/knowledgerepo/baseSettings/getRolesForCurrentUser', params)
}

enum ROLE {
  'operation' = 'operation',
  'reader' = 'reader',
  'author' = 'author',
}

export type ReqSaveKnowledgeConfig = {
  repoType: `${KnowledgeBaseRepoType}`
  role: `${ROLE}`
  userId: number
  userName: string
  userType: number
  id?: number
}
/** 保存知识库基础设置 */
export const saveKnowledgeConfigApi = (params: ReqSaveKnowledgeConfig[]) => {
  return POST('/knowledgerepo/baseSettings/save', params)
}

/** 获取知识库基础设置 */
export const getKnowledgeConfigApi = () => {
  return GET<ReqSaveKnowledgeConfig[]>('/knowledgerepo/baseSettings/get')
}
