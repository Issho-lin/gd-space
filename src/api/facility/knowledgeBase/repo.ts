/*
 * @Author: linqibin
 * @Date: 2023-08-10 11:51:25
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-22 18:05:42
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, POSTENCODED, POSTFORM } from '@/utils/request'
import type { KnowledgeBaseRepoType } from './category'

export type ReqKnowledgeBasePages = PageType & {
  title?: string
  catagoryId: number
  repoType: `${KnowledgeBaseRepoType}`
}

export type ResKnowledgeBasePages = {
  id: number
  title: string
  code: string
  ext: string
  catagoryId: number
  repoType: `${KnowledgeBaseRepoType}`
  /** 是否关联了设备或品类：0-否；1-关联了设备；2-关联了品类 */
  relDeviceProduct: number
  relDeviceCount: number
  content: string
  remark: string
  deleteFlag: number
  createTime: string
  updateTime: string
  createId: number
  updateId: number
  productNames: string
  deviceProductList: []
}

/** 分页查询知识库文档记录 */
export const getKnowledgeBasePagesApi = (params: any) => {
  return GET<{
    total: number
    data: ResKnowledgeBasePages[]
  }>('/knowledgerepo/doc/getDocPageList', params)
}

/** 删除知识库文档 */
export const deleteKnowledgeBaseApi = (params: { id: number }) => {
  return POSTENCODED('/knowledgerepo/doc/deleteDoc', params)
}

export type ReqAddKnowledgeBase = {
  title: string
  content: string
  catagoryId: number
  relDeviceProduct: number
  deviceProductList: {
    deviceProductId: number
    deviceProductName: string
  }[]
}
/** 新增知识库文档 */
export const addKnowledgeBaseApi = (params: ReqAddKnowledgeBase) => {
  return POST('/knowledgerepo/doc/addDeviceRepairRepoDoc', params)
}

export type ReqEditKnowledgeBase = ReqAddKnowledgeBase & {
  id: number
}
/** 编辑知识库文档 */
export const editKnowledgeBaseApi = (params: ReqEditKnowledgeBase) => {
  return POST('/knowledgerepo/doc/updateDeviceRepairRepoDoc', params)
}

export const uploadMediaUrl = '/knowledgerepo/doc/richEditorUploadPic'
/** 富文本编辑器上传图片 */
export const uploadMediaApi = (params: { file: File }) => {
  return POSTFORM<string>('/knowledgerepo/doc/richEditorUploadPic', params)
}

export type ResKnowledgeBaseDetail = {
  id: number
  projectId: number
  title: string
  content: string
  catagoryId: number
  repoType: `${KnowledgeBaseRepoType}`
  relDeviceProduct: number
  relDeviceCount: number
  remark: string
  updateTime: number
  deviceProductList: {
    deviceProductId: number
    deviceProductName: string
    productPath?: string
  }[]
}
/** 根据Id获取知识库文档详情 */
export const getKnowledgeBaseDetailApi = (params: { id: number }) => {
  return GET<ResKnowledgeBaseDetail>('/knowledgerepo/doc/getDetailById', params)
}
