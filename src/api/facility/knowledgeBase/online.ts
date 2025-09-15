import { GET, POST, POSTENCODED, POSTFORM } from '@/utils/request'

export type ReqAddOnlineKnowledgeBase = {
  catagoryId: number
  file: File
  remark: string
}
/** 新增在线知识库文档 */
export const addOnlineKnowledgeBaseApi = (params: ReqAddOnlineKnowledgeBase) => {
  return POSTFORM('/knowledgerepo/doc/addOnlineDoc', params)
}

export type ReqEditOnlineKnowledgeBase = {
  id: number
  remark: string
}
/** 编辑在线知识库文档 */
export const editOnlineKnowledgeBaseApi = (params: ReqEditOnlineKnowledgeBase) => {
  return POST('/knowledgerepo/doc/updateOnlineDoc', params)
}

/** 下载在线知识库文档 */
export const downloadOnlineKnowledgeBaseApi = (params: { id: number }) => {
  return GET('/knowledgerepo/doc/downloadOnlineDoc', params, 'blob')
}

export type ResKnowledgeBaseCategoryUserGroup = {
  id: number
  name: string
  catagoryId: number
  functionCodes: string
}
/** 查询分类下的所有用户组 */
export const getKnowledgeBaseCategoryUserGroupApi = (params: { catagoryId: number }) => {
  return GET<ResKnowledgeBaseCategoryUserGroup[]>('/knowledgerepo/usergroup/list', params)
}

export type ReqAddKnowledgeBaseCategoryUserGroup = {
  id?: number
  name: string
  catagoryId: number
}
/** 新增/编辑在线知识库用户组 */
export const addKnowledgeBaseCategoryUserGroupApi = (
  params: ReqAddKnowledgeBaseCategoryUserGroup,
) => {
  return POST('/knowledgerepo/usergroup/save', params)
}

/**删除在线知识库用户组 */
export const deleteKnowledgeBaseCategoryUserGroupApi = (params: { id: number }) => {
  return POSTENCODED('/knowledgerepo/usergroup/delete', params)
}

export type ResKnowledgeBaseUserGroupUser = {
  id: number
  userId: number
  userName: string
  /** 用户类型：0-人员；1-岗位 */
  userType: number
}
/** 查询用户组下的用户 */
export const getKnowledgeBaseUserGroupUserApi = (params: { userGroupId: number }) => {
  return GET<ResKnowledgeBaseUserGroupUser[]>('/knowledgerepo/usergroup/listUser', params)
}

export type ReqAetKnowledgeBaseUserGroupAuth = {
  id: number
  functionCodes: string
  userList: {
    userId: number
    userName: string
    userType: number
    id?: number
  }[]
}
/** 编辑用户组用户和功能权限 */
export const setKnowledgeBaseUserGroupAuthApi = (params: ReqAetKnowledgeBaseUserGroupAuth) => {
  return POST('/knowledgerepo/usergroup/editUsersAndFunction', params)
}

export type ResOnlineKnowledgeBaseAuth = Record<number, string[]>

/** 获取当前用户的在线文档操作操作权限 */
export const getOnlineKnowledgeBaseAuthApi = () => {
  return GET<ResOnlineKnowledgeBaseAuth>(
    '/knowledgerepo/usergroup/getCatagoryFunctionCodesForCurrentUser',
  )
}
