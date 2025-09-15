/*
 * @Author: linqibin
 * @Date: 2024-11-11 10:39:53
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-19 17:18:22
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST } from '@/utils/request'

export type ReqMeetingRoomPages = PageType & {
  projectId?: number
  enableStatus?: boolean
  roomTypeId?: number
  roomName?: string
}

export type ResMeetingRoomPages = {
  id: number
  projectId: number
  roomTypeId: number
  roomTypeName: string
  roomName: string
  roomDeviceIds: string
  roomDeviceNames: string[]
  seatingCapacity: number
  thumbnailUrl: string
  bookingInformation: string
  bookingLimitType: string
  bookingLimit: number
  bookingDurationLimitType: string
  bookingDuration: number
  singleBookingDurationType: string
  singleBookingDuration: number
  availableTimePeriod: string
  createUserId: number
  creator: string
  enableStatus: number
  createTime: number
  updateTime: number
  reservations: string
}

export const getMeetingRoomPagesApi = (params: ReqMeetingRoomPages) => {
  return GET<{ total: number; records: ResMeetingRoomPages[] }>(
    '/operation/meeting/meetingRoom/roomPage',
    params,
  )
}

export type ReqAddMeetingRoom = {
  projectId: number
  roomTypeId: number
  roomName: string
  roomDeviceIds: string
  seatingCapacity: number
  thumbnailUrl: string
  bookingInformation: string
  /** 预定次数限制类型（枚举值：DAY，WEEK，YEARMONTH） */
  bookingLimitType: string
  bookingLimit: number
  /** 预定时长限制类型（枚举值：DAY，WEEK，YEARMONTH） */
  bookingDurationLimitType: string
  bookingDuration: number
  /** 单次预定时长类型(小于、小于等于、等于、大于) */
  singleBookingDurationType: string
  singleBookingDuration: number
  availableTimePeriod: string
}
export const addMeetingRoomApi = (params: ReqAddMeetingRoom) => {
  return POST('/operation/meeting/meetingRoom/addRoom', params)
}

export type ReqUpdateMeetingRoom = ReqAddMeetingRoom & {
  id: number
}
export const updateMeetingRoomApi = (params: ReqUpdateMeetingRoom) => {
  return POST('/operation/meeting/meetingRoom/editRoom', params)
}

export const deleteMeetingRoomApi = (params: { id: number }) => {
  return GET('/operation/meeting/meetingRoom/deleteRoom', params)
}

export type ReqActivateMeetingRoom = {
  id: number
  enableStatus: boolean
}
export const activateMeetingRoomApi = (params: ReqActivateMeetingRoom) => {
  return GET('/operation/meeting/meetingRoom/enableRoom', params)
}

export const getMeetingRoomInfoApi = (params: { id: number }) => {
  return GET<ResMeetingRoomPages>('/operation/meeting/meetingRoom/roomDetail', params)
}

export type ReqMeetingRoomTypeList = {
  roomTypeName?: string
}
export type ResMeetingRoomTypeList = {
  id: number
  roomTypeName: string
  remarks: string
  createUserId: number
  creator: string
  createTime: number
  updateTime: number
}
export const getMeetingRoomTypeListApi = (params?: ReqMeetingRoomTypeList) => {
  return GET<ResMeetingRoomTypeList[]>('/operation/meeting/meetingRoomConfig/roomTypeList', params)
}

export type ReqMeetingRoomDeviceList = {
  deviceName?: string
}
export type ResMeetingRoomDeviceList = {
  id: number
  deviceName: string
  remarks: string
  createUserId: number
  creator: string
  enableStatus: boolean
  createTime: number
  updateTime: number
}
export const getMeetingRoomDeviceListApi = (params?: ReqMeetingRoomDeviceList) => {
  return GET<ResMeetingRoomDeviceList[]>(
    '/operation/meeting/meetingRoomConfig/roomDeviceList',
    params,
  )
}

/** -------------会议室设备---------------------- */

export type ReqRoomDevicePages = PageType & {
  deviceName?: string
}

export const getRoomDevicePagesApi = (params: ReqRoomDevicePages) => {
  return GET<{ total: number; records: any[] }>(
    '/operation/meeting/meetingRoomConfig/roomDevicePage',
    params,
  )
}

export type ReqAddRoomDevice = {
  deviceName: string
  remarks: string
}

export const addRoomDeviceApi = (params: ReqAddRoomDevice) => {
  return POST('/operation/meeting/meetingRoomConfig/addRoomDevice', params)
}

export type ReqUpdateRoomDevice = ReqAddRoomDevice & {
  id: number
}
export const updateRoomDeviceApi = (params: ReqUpdateMeetingRoom) => {
  return POST('/operation/meeting/meetingRoomConfig/editRoomDevice', params)
}

export const deleteRoomDeviceApi = (params: { id: number }) => {
  return GET('/operation/meeting/meetingRoomConfig/deleteRoomDevice', params)
}

export type ReqActivateRoomDevice = {
  id: number
  enableStatus: boolean
}
export const activateRoomDeviceApi = (params: ReqActivateRoomDevice) => {
  return GET('/operation/meeting/meetingRoomConfig/enableRoomDevice', params)
}

/** -------------会议室类型---------------------- */

export type ReqRoomTypePages = PageType & {
  roomTypeName?: string
}

export const getRoomTypePagesApi = (params: ReqRoomTypePages) => {
  return GET<{ total: number; records: any[] }>(
    '/operation/meeting/meetingRoomConfig/roomTypePage',
    params,
  )
}

export type ReqAddRoomType = {
  roomTypeName: string
  remarks: string
}

export const addRoomTypeApi = (params: ReqAddRoomType) => {
  return POST('/operation/meeting/meetingRoomConfig/addRoomType', params)
}

export type ReqUpdateRoomType = ReqAddRoomType & {
  id: number
}
export const updateRoomTypeApi = (params: ReqUpdateMeetingRoom) => {
  return POST('/operation/meeting/meetingRoomConfig/editRoomType', params)
}

export const deleteRoomTypeApi = (params: { id: number }) => {
  return GET('/operation/meeting/meetingRoomConfig/deleteRoomType', params)
}

/** -------------审批人设置---------------------- */
export type ReqRoomConfigPages = PageType

export const getRoomConfigPagesApi = (params: ReqRoomTypePages) => {
  return GET<{ total: number; records: any[] }>(
    '/operation/meeting/meetingRoomConfig/pageRoomConfig',
    params,
  )
}

export type ReqAddRoomConfig = {
  projectId: number
  approves: string
}

export const addRoomConfigApi = (params: ReqAddRoomConfig) => {
  return POST('/operation/meeting/meetingRoomConfig/addRoomConfig', params)
}

export type ReqUpdateRoomConfig = ReqAddRoomConfig & {
  id: number
}
export const updateRoomConfigApi = (params: ReqUpdateMeetingRoom) => {
  return POST('/operation/meeting/meetingRoomConfig/editRoomConfig', params)
}

export const deleteRoomConfigApi = (params: { id: number }) => {
  return GET('/operation/meeting/meetingRoomConfig/deleteRoomConfig', params)
}

/** -------------会议室预约记录---------------------- */
export type ReqMeetingRoomRecordPages = {
  projectId?: number
  meetingRoomTypeId?: number
  roomName?: string
  approveStatus?: number
  startTime?: string
  endTime?: string
}
export type ResMeetingRoomRecordPages = {
  id: number
  meetingRoomId: number
  meetingRoomName: string
  seatingCapacity: number
  meetingRoomTopic: string
  meetingAgenda: string
  /** {userId: string, userName: string}[] */
  participant: string
  creatorUserId: number
  creator: string
  telephone: string
  appointmentDate: string
  appointmentTime: string
  approveStatus: number
  createTime: number
  updateTime: number
  remarks: string
  hasApproveAuth: boolean
}
export const getMeetingRoomRecordPagesApi = (params: PageType & ReqMeetingRoomRecordPages) => {
  return GET<{ total: number; records: ResMeetingRoomRecordPages[] }>(
    '/operation/meeting/meetingRoom/reservationPage',
    params,
  )
}

export const cancelMeetingRoomBookingApi = (params: { id: number }) => {
  return GET('/operation/meeting/meetingRoom/cancelReservation', params)
}

export type ReqApproveMeetingRoomBooking = {
  id: number
  remarks?: string
}
export const approveMeetingRoomBookingApi = (params: ReqApproveMeetingRoomBooking) => {
  return GET('/operation/meeting/meetingRoom/approvedReservation', params)
}

export const rejectMeetingRoomBookingApi = (params: ReqApproveMeetingRoomBooking) => {
  return GET('/operation/meeting/meetingRoom/refuseReservation', params)
}

export const exportMeetingRoomBookingRecordApi = (params: ReqMeetingRoomRecordPages) => {
  return GET('/operation/meeting/meetingRoom/exportReservationList', params, 'blob')
}
