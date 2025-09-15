import { ZoneSubscribe } from '@/api/zone'
import useRequest from 'ahooks/lib/useRequest'

export function useZoneSubscribeApi() {
  const {
    run: getZoneSubscribeData,
    data,
    loading,
  } = useRequest(
    async (params: ZoneSubscribe.ReqAvailableReservation) => {
      const res: any = await ZoneSubscribe.getAvailableReservationApi(params)
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const { run: checkReservation } = useRequest(
    async (
      params: ZoneSubscribe.ReqCheckReservation,
      onSuccess?: VoidFunction,
      onError?: VoidFunction,
    ) => {
      const res = await ZoneSubscribe.checkReservationApi(params)
      if (res.code === 200) {
        onSuccess?.()
      } else {
        onError?.()
      }
    },
    { manual: true },
  )

  const { run: reservationRoom, loading: reservationLoading } = useRequest(
    async (params: ZoneSubscribe.ReqCheckReservation, onSuccess?: VoidFunction) => {
      const res = await ZoneSubscribe.reservationRoomApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: getAppointmentTimeListApi, data: appointmentTimeList } = useRequest(
    async (params: ZoneSubscribe.ReqAppointmentTimeList) => {
      const res: any = await ZoneSubscribe.getAppointmentTimeListApi(params)
      if (res.code === 200) {
        return res.data
      }
      return []
    },
    { manual: true },
  )

  const { run: getRoomTimeStatus, data: roomTimeStatus } = useRequest(
    async (params: ZoneSubscribe.ReqRoomTimeStatus) => {
      const res = await ZoneSubscribe.getRoomTimeStatusApi(params)
      if (res.code === 200) {
        return res.data
      }
    },
    { manual: true },
  )

  return {
    getZoneSubscribeData,
    data,
    loading,
    checkReservation,
    reservationRoom,
    reservationLoading,
    getAppointmentTimeListApi,
    appointmentTimeList,
    getRoomTimeStatus,
    roomTimeStatus,
  }
}
