import { GET, POST } from '@/utils/request'

export type ReqAvailableReservation = {
  projectId: number
  dateType: string
  roomTypeId: number
}

export const getAvailableReservationApi = (params: ReqAvailableReservation) => {
  return GET('/operation/meeting/meetingRoom/getAvailableReservation', params)
}

//预约会议室校验（是否符合会议室策略）
export type ReqCheckReservation = {
  meetingRoomId: number
  meetingRoomTopic: string
  meetingAgenda: string
  participant: string
  telephone: string
  appointmentDate: string
  appointmentTime: string
}

export const checkReservationApi = (params: ReqCheckReservation) => {
  return POST('/operation/meeting/meetingRoom/checkReservation', params)
}

//预约会议室
export const reservationRoomApi = (params: ReqCheckReservation) => {
  return POST('/operation/meeting/meetingRoom/reservationRoom', params)
}

//会议室详情_获取会议室已预约的时间段
export type ReqAppointmentTimeList = {
  meetingRoomId: number
  appointmentDate: string
}

export const getAppointmentTimeListApi = (params: ReqAppointmentTimeList) => {
  return GET('/operation/meeting/meetingRoom/getAppointmentTimeList', params)
}

export type ReqRoomTimeStatus = {
  projectId: number
  roomTypeId: number
  appointmentDate: string
}
export type ResRoomTimeStatus = {
  timePeriod: string
  systemTime: number
  roomTimes: {
    id: number
    roomName: string
    roomTimePeriod: string
    appointmentTimes: string[]
    appointment: {
      meetingRoomTopic: string
      appointmentDate: string
      appointmentTime: string
      appointmentUser: string
    }[]
  }[]
}
export const getRoomTimeStatusApi = (params: ReqRoomTimeStatus) => {
  return GET<ResRoomTimeStatus>('/operation/meeting/meetingRoom/getRoomTimeStatus', params)
}
