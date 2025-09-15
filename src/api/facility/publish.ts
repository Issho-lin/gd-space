import { GET, POST, POSTENCODED } from '@/utils/request'

export type ReqPublishListByPage = PageType & {
  title?: string
  projectId: number
  /** 发布类型：0-广告；1-资讯 */
  pubType: number
}

export type ResPublishListByPage = {
  id: string
  title: string
  /** 发布类型：0-广告；1-资讯 */
  pubType: number
  /** 内容类型：0-图片；1-视频；2-文章 */
  contentType: number
  content: string
  pubDesc: string
  linkUrl: string
  tagId: string
  tagName: string
  keywords: string
  pubLocation: number
  timerPubTime: string
  sort: number
  status: number
  pubTime: string
  projectId: number
  projectName: string
  imagePath: string
}

export const getPublishListByPageApi = (params: ReqPublishListByPage) => {
  return GET<{ total: number; data: ResPublishListByPage[] }>(
    '/account/publish/queryByPage',
    params,
  )
}

export type ReqAddPublish = {
  title: string
  /** 发布类型：0-广告；1-资讯 */
  pubType: number
  /** 内容类型：0-图片；1-视频；2-文章 */
  contentType: number
  content: string
  pubDesc?: string
  linkUrl?: string
  tagId?: number
  keywords?: string
  /** 发布位置，0-移动端 */
  pubLocation: number
  /** 定时发布时间，yyyy-MM-dd HH:mm:ss */
  timerPubTime?: string
  sort: number
  projectId: number
  projectName: string
}

export const addPublishApi = (params: ReqAddPublish) => {
  return POST('/account/publish/add', params)
}

export type ReqEditPublish = ReqAddPublish & { id: string }
export const editPublishApi = (params: ReqEditPublish) => {
  return POST('/account/publish/edit', params)
}

export const deletePublishApi = (params: { id: string }) => {
  return POSTENCODED('/account/publish/delById', params)
}

export type ReqDispatchPublish = {
  id: string
  /** 0-下架；1-上架 */
  status: number
}
export const dispatchPublishApi = (params: ReqDispatchPublish) => {
  return POST('/account/publish/upDownShelf', params)
}

export type ReqTagListByPage = PageType & {
  /** 标签类型：PUB_INFO-发布信息 */
  tagType: 'PUB_INFO'
  projectId: number
}
export type ResTagList = {
  id: string
  tagName: string
  remark: string
  tagType: string
  projectId: number
  projectName: string
}
export const getTagListByPageApi = (params: ReqTagListByPage) => {
  return GET<{ total: number; data: ResTagList[] }>('/account/tag/queryByPage', params)
}

export type ReqTagList = {
  /** 标签类型：PUB_INFO-发布信息 */
  tagType: 'PUB_INFO'
  projectId: number
}
export const getTagListApi = (params: ReqTagList) => {
  return GET<ResTagList[]>('/account/tag/list', params)
}

export type ReqAddTag = {
  tagName: string
  remark?: string
  tagType: 'PUB_INFO'
  projectId: number
  projectName: string
}
export const addTagApi = (params: ReqAddTag) => {
  return POST('/account/tag/add', params)
}

export type ReqEditTag = ReqAddTag & { id: string }

export const editTagApi = (params: ReqEditTag) => {
  return POST('/account/tag/edit', params)
}

export const deleteTagApi = (params: { id: string }) => {
  return POSTENCODED('/account/tag/delById', params)
}
