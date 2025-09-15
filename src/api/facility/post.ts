import { GET, POST } from '@/utils/request'

export type ResPostList = {
  id: number
  postName: string
  postLevel: number
  postLevelName: string
}
/** 获取岗位列表 */
export const fetchPostListApi = () => {
  return GET<ResPostList[]>('/facility/post/list')
}

export type ResEmployee = {
  postId: number
  postName: string
  employees: {
    relId: number
    employeeId: number
    employeeName: string
    employeeCode: string
  }[]
}

export type ReqEmployee = {
  postId?: number
  searchKey?: string
  type?: 'scheduling_manage'
  projectId?: number
}
/** 获取人员列表 */
export const fetchEmployeeListApi = (params: ReqEmployee) => {
  return POST<ResEmployee>('/facility/postemployeerel/queryEmployee', params)
}

/** 查询岗位层级 */
export const fetchPostLevelApi = () => {
  return GET('/facility/postlevel/list')
}

/** 查询岗位角色 */
export const fetchPostOptionApi = (params: { postLevel?: number }) => {
  return GET('/facility/post/list', params)
}

export type PostPageParams = {
  postName?: string
  pageNum: number
  pageSize: number
}
/** 查询岗位列表 */
export const fetchPostPageApi = (params: PostPageParams) => {
  return GET('/facility/post/page', params)
}

export type AddOrUpdataPostParams = {
  postName: string
  postLevelName: string
  postLevel?: number
  id?: number
}
/** 新增或编辑岗位 */
export const addOrUpdataPostApi = (params: AddOrUpdataPostParams) => {
  return POST('/facility/post/save', params)
}

export type RelEmployeePostParams = {
  employeeId: number
  employeeName: string
  employeeCode: string
  postRel: any
}
/** 员工关联岗位 */
export const relEmployeePostApi = (params: RelEmployeePostParams) => {
  return POST('/facility/postemployeerel/relEmployeePost', params)
}

export type EmployeePageParams = {
  postId: number
  pageNum: number
  pageSize: number
}

/** 点击管理用户-员工分页 */
export const fetchEmployeePageApi = (params: EmployeePageParams) => {
  return GET('/facility/postemployeerel/queryEmployeePage', params)
}

export type EmployeeParams = {
  searchKey?: string
  postId?: number
}
/** 点击分配用户-员工分页*/
export const fetchEmployeeApi = (params: EmployeeParams) => {
  return POST('/facility/postemployeerel/queryEmployee', params, 'json', { __NO_SURVEY__: true })
}

export type PostEmployeeParams = {
  postName: string
  postId: number
  employeeRel: any[]
}
/** 分配用户 */
export const postEmployeeApi = (params: PostEmployeeParams) => {
  return POST('/facility/postemployeerel/save', params)
}

/** 移除员工岗位关联关系 */
export const removeRelEmployeeApi = (params: { relId: number }) => {
  return GET('/facility/postemployeerel/removeRelEmployee', params)
}

export type ReqEmployeeRelUser = {
  searchKey?: string
  employeeOrg?: number
  tenantId?: number
  employeeIds?: string
  postId?: number
}
export type ResEmployeeRelUser = {
  employeeId: string
  employeeCode: string
  employeeName: string
  mobile: string
  employeeJob: string
  employeeOrg: number
  orgName: string
  /** 证件类型：0:身份证，1：护照，2：港澳通行证，3：台胞证 */
  certificateType: number
  certificateCode: string
  /** 性别：0：男，1：女 */
  gender: number
  nativePlace: string
  address: string
  birthday: string
  employeePhoto: string
  /** 学历：1：小学、2：初中、3：高中、4：大专、5：大学本科、6：研究生、7：博士 */
  employeeEducation: number
  remark: string
  postEmployeeRelDTOs: {
    postId: number
    postName: string
    postLevelId: number
    postLevelName: string
  }[]
}

/** 员工不分页（排除未关联用户的员工） */
export const fetchEmployeeRelUserApi = (params: ReqEmployeeRelUser) => {
  return GET<ResEmployeeRelUser[]>('/account/employee/relUser', params)
}
