import { ZoneMeetingRoom } from '@/api/zone'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'
import { useEffect } from 'react'

export function useMeetingRoomApi() {
  const {
    run: getMeetingRoomPages,
    data: { total = 0, records = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneMeetingRoom.ReqMeetingRoomPages) => {
      const res = await ZoneMeetingRoom.getMeetingRoomPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, records: [] }
    },
    { manual: true },
  )

  const { run: addMeetingRoom, loading: addLoading } = useRequest(
    async (params: ZoneMeetingRoom.ReqAddMeetingRoom, onSuccess?: VoidFunction) => {
      const res = await ZoneMeetingRoom.addMeetingRoomApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateMeetingRoom, loading: updateLoading } = useRequest(
    async (params: ZoneMeetingRoom.ReqUpdateMeetingRoom, onSuccess?: VoidFunction) => {
      const res = await ZoneMeetingRoom.updateMeetingRoomApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteMeetingRoom } = useRequest(
    async (params: { id: number }) => {
      const res = await ZoneMeetingRoom.deleteMeetingRoomApi(params)
      return res.code
    },
    { manual: true },
  )

  const { run: activateMeetingRoom, loading: activateLoading } = useRequest(
    async (params: ZoneMeetingRoom.ReqActivateMeetingRoom, onSuccess?: VoidFunction) => {
      const res = await ZoneMeetingRoom.activateMeetingRoomApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  return {
    getMeetingRoomPages,
    total,
    records,
    loading,
    addMeetingRoom,
    addLoading,
    updateMeetingRoom,
    updateLoading,
    deleteMeetingRoom,
    activateMeetingRoom,
    activateLoading,
  }
}

export function useMeetingRoomInfo(id: number) {
  const { run: getMeetingRoomInfo, data: info } = useRequest(
    async (params: { id: number }) => {
      const res = await ZoneMeetingRoom.getMeetingRoomInfoApi(params)
      if (res.code === 200) {
        return res.data
      }
      return {} as ZoneMeetingRoom.ResMeetingRoomPages
    },
    { manual: true },
  )

  useEffect(() => {
    if (id) {
      getMeetingRoomInfo({ id })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  return { getMeetingRoomInfo, info }
}

export function useMeetingRoomTypeList() {
  const { run: getMeetingRoomTypeList, data: roomTypeList = [] } = useRequest(
    async (params: ZoneMeetingRoom.ReqMeetingRoomTypeList) => {
      const res = await ZoneMeetingRoom.getMeetingRoomTypeListApi(params)
      if (res.code === 200) {
        return res.data.map((item) => ({ label: item.roomTypeName, value: item.id }))
      }
      return []
    },
    { manual: false },
  )
  return {
    getMeetingRoomTypeList,
    roomTypeList,
  }
}

export function useMeetingRoomDeviceList() {
  const { run: getMeetingRoomDeviceList, data: roomDeviceList = [] } = useRequest(
    async (params: ZoneMeetingRoom.ReqMeetingRoomDeviceList) => {
      const res = await ZoneMeetingRoom.getMeetingRoomDeviceListApi(params)
      if (res.code === 200) {
        return res.data.map((item) => ({ label: item.deviceName, value: `${item.id}` }))
      }
      return []
    },
    { manual: false },
  )
  return {
    getMeetingRoomDeviceList,
    roomDeviceList,
  }
}

export function useRoomDeviceApi() {
  const {
    run: getRoomDevicePages,
    data: { total = 0, records = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneMeetingRoom.ReqRoomDevicePages) => {
      const res = await ZoneMeetingRoom.getRoomDevicePagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, records: [] }
    },
    { manual: true },
  )

  const { run: addRoomDevice, loading: addLoading } = useRequest(
    async (params: ZoneMeetingRoom.ReqAddRoomDevice, onSuccess?: VoidFunction) => {
      const res = await ZoneMeetingRoom.addRoomDeviceApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateRoomDevice, loading: updateLoading } = useRequest(
    async (params: ZoneMeetingRoom.ReqUpdateMeetingRoom, onSuccess?: VoidFunction) => {
      const res = await ZoneMeetingRoom.updateRoomDeviceApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteRoomDevice } = useRequest(
    async (params: { id: number }) => {
      const res = await ZoneMeetingRoom.deleteRoomDeviceApi(params)
      return res.code
    },
    { manual: true },
  )

  const { run: activateRoomDevice, loading: activateLoading } = useRequest(
    async (params: ZoneMeetingRoom.ReqActivateRoomDevice, onSuccess?: VoidFunction) => {
      const res = await ZoneMeetingRoom.activateRoomDeviceApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  return {
    getRoomDevicePages,
    total,
    records,
    loading,
    addRoomDevice,
    addLoading,
    updateRoomDevice,
    updateLoading,
    deleteRoomDevice,
    activateRoomDevice,
    activateLoading,
  }
}

export function useRoomTypeApi() {
  const {
    run: getRoomTypePages,
    data: { total = 0, records = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneMeetingRoom.ReqRoomTypePages) => {
      const res = await ZoneMeetingRoom.getRoomTypePagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, records: [] }
    },
    { manual: true },
  )

  const { run: addRoomType, loading: addLoading } = useRequest(
    async (params: ZoneMeetingRoom.ReqAddRoomType, onSuccess?: VoidFunction) => {
      const res = await ZoneMeetingRoom.addRoomTypeApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateRoomType, loading: updateLoading } = useRequest(
    async (params: ZoneMeetingRoom.ReqUpdateMeetingRoom, onSuccess?: VoidFunction) => {
      const res = await ZoneMeetingRoom.updateRoomTypeApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteRoomType } = useRequest(
    async (params: { id: number }) => {
      const res = await ZoneMeetingRoom.deleteRoomTypeApi(params)
      return res.code
    },
    { manual: true },
  )
  return {
    getRoomTypePages,
    total,
    records,
    loading,
    addRoomType,
    addLoading,
    updateRoomType,
    updateLoading,
    deleteRoomType,
  }
}

export function useRoomConfigApi() {
  const {
    run: getRoomConfigPages,
    data: { total = 0, records = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneMeetingRoom.ReqRoomConfigPages) => {
      const res = await ZoneMeetingRoom.getRoomConfigPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, records: [] }
    },
    { manual: true },
  )

  const { run: addRoomConfig, loading: addLoading } = useRequest(
    async (params: ZoneMeetingRoom.ReqAddRoomConfig, onSuccess?: VoidFunction) => {
      const res = await ZoneMeetingRoom.addRoomConfigApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: updateRoomConfig, loading: updateLoading } = useRequest(
    async (params: ZoneMeetingRoom.ReqUpdateMeetingRoom, onSuccess?: VoidFunction) => {
      const res = await ZoneMeetingRoom.updateRoomConfigApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { runAsync: deleteRoomConfig } = useRequest(
    async (params: { id: number }) => {
      const res = await ZoneMeetingRoom.deleteRoomConfigApi(params)
      return res.code
    },
    { manual: true },
  )
  return {
    getRoomConfigPages,
    total,
    records,
    loading,
    addRoomConfig,
    addLoading,
    updateRoomConfig,
    updateLoading,
    deleteRoomConfig,
  }
}

export function useMeetingRoomRecordApi() {
  const {
    run: getMeetingRoomRecordPages,
    data: { total = 0, records = [] } = {},
    loading,
  } = useRequest(
    async (params: ZoneMeetingRoom.ReqMeetingRoomRecordPages & PageType) => {
      const res = await ZoneMeetingRoom.getMeetingRoomRecordPagesApi(params)
      if (res.code === 200) {
        return res.data
      }
      return { total: 0, records: [] }
    },
    { manual: true },
  )

  const { run: cancelMeetingRoomBooking, loading: cancelLoading } = useRequest(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      const res = await ZoneMeetingRoom.cancelMeetingRoomBookingApi(params)
      if (res.code) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: approveMeetingRoomBooking, loading: approveLoading } = useRequest(
    async (params: ZoneMeetingRoom.ReqApproveMeetingRoomBooking, onSuccess?: VoidFunction) => {
      const res = await ZoneMeetingRoom.approveMeetingRoomBookingApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: rejectMeetingRoomBooking, loading: rejectLoading } = useRequest(
    async (params: ZoneMeetingRoom.ReqApproveMeetingRoomBooking, onSuccess?: VoidFunction) => {
      const res = await ZoneMeetingRoom.rejectMeetingRoomBookingApi(params)
      if (res.code === 200) {
        onSuccess?.()
      }
    },
    { manual: true },
  )

  const { run: exportMeetingRoomBookingRecord, loading: exportLoading } = useRequest(
    async (params: ZoneMeetingRoom.ReqMeetingRoomRecordPages) => {
      const res = await (<any>ZoneMeetingRoom.exportMeetingRoomBookingRecordApi(params))
      if (res) downloadExcel(res)
    },
    { manual: true },
  )

  return {
    getMeetingRoomRecordPages,
    total,
    records,
    loading,
    cancelMeetingRoomBooking,
    cancelLoading,
    approveMeetingRoomBooking,
    approveLoading,
    rejectMeetingRoomBooking,
    rejectLoading,
    exportMeetingRoomBookingRecord,
    exportLoading,
  }
}
