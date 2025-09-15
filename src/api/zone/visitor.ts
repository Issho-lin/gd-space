import { GET, POST } from '@/utils/request'

export type ResVisitorStatis = {
  total: number
  waitAudit: number
  completed: number
  expired: number
}

export const getVisitorAppointmentStatisApi = (params?: { projectId?: number }) => {
  return GET<ResVisitorStatis>('/platform/visitorAppointment/statistics', params)
}

export type ReqVisitorPages = PageType & {
  searchKey?: string
  visitStartTime?: string
  visitEndTime?: string
  projectId?: number
}

export type ResVisitorPages = {
  id: number
  userId: string
  nickName: string
  mobile: string
  projectName: string
  projectId: number
  visitStartTime: string
  visitTime: string
  visitEndTime: string
  visitorCompany: string
  visitorPersonId: string
  visitorPerson: string
  visitorPhone: string
  carNumber: string
  faceUrl: string
  appointmentStatus: string
  appointmentStatusName: string
  qrCode: string
  remark: string
  creator: string
  createTime: number
}
export const getVisitorAppointmentPagesApi = (params: ReqVisitorPages) => {
  return GET<{ total: number; data: ResVisitorPages[] }>(
    '/platform/visitorAppointment/page',
    params,
  )
}

export type ResVisitorInfo = {
  id: number
  userId: string
  nickName: string
  mobile: string
  projectName: string
  projectId: number
  visitStartTime: string
  visitTime: string
  visitEndTime: string
  visitorCompany: string
  visitorPersonId: string
  visitorPerson: string
  visitorPhone: string
  appointmentStatus: string
  visitorDoorOpenLogsVOList: {
    logId: number
    openType: number
    openTime: string
    deviceName: string
    userName: string
    userType: number
    userTypeName: string
    userHouseName: string
    accessType: number
    accessTypeName: string
    openModeName: string
    userMobile: string
    userOrgName: string
    deviceId: string
    openStatus: number
    buildName: string
    projectId: number
    projectName: string
    faceUrl: string
  }[]
}
export const getVisitorAppointmentInfoApi = (params: { id: number }) => {
  return GET<ResVisitorInfo>('/platform/visitorAppointment/detail', params)
}

export type ReqApproveVisitor = {
  userId: string
  ownerId?: string
  passTime: string[]
  faceUrl: string
  projectId: number
  buildIds: number[]
  remark?: string
  phone?: string
  visitorName?: string
  personType: number
}

export const approveVisitorAppointmentApi = (params: ReqApproveVisitor) => {
  return POST('/platform/visitorAppointment/approvalAuthorization', params)
}

export type ReqRejectVisitor = {
  id: number
  remark: string
}

export const rejectVisitorAppointmentApi = (params: ReqRejectVisitor) => {
  return POST('/platform/visitorAppointment/rejectAuthorization', params)
}

export type ReqVisitorOpenRecord = PageType & {
  searchKey?: string
  startTime?: string
  endTime?: string
  projectId?: number
  openType?: number
}
export type ResVisitorOpenRecord = {
  accessType: number
  accessTypeName: string
  buildName: string
  deviceId: string
  deviceName: string
  logId: number
  openModeName: string
  openStatus: number
  openTime: string
  openType: number
  projectId: number
  projectName: string
  userHouseName: string
  userMobile: string
  userName: string
  userOrgName: string
  userType: number
  userTypeName: string
  faceUrl: string
}
export const getVisitorOpenRecordApi = (params: ReqVisitorOpenRecord) => {
  return GET<{ total: number; data: ResVisitorOpenRecord[] }>(
    '/platform/visitorAppointment/visitorPage',
    params,
  )
}
