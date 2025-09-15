/*
 * @Author: linqibin
 * @Date: 2022-02-15 12:22:29
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 10:23:02
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { ParkLot } from '@/api/community'
import { downloadExcel } from '@/utils/file'
import { message } from 'antd'
import { useRequest } from 'ahooks'

export function useParkAPi() {
  const [total, setTotal] = useState(0)
  const [parkList, setPackList] = useState<ParkLot.ListType[]>([])

  const { run: fetchParkList, loading } = useRequest(async (params: ParkLot.FetchParkListParams) => {
    try {
      const res = await ParkLot.fetchParkListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setPackList(data.data)
      }
    } catch (err) {}
  }, { manual: true })

  return {
    total,
    parkList,
    fetchParkList,
    loading
  }
}

export function useAddParkApi() {
  const { run: dispatchAddPark, loading } = useRequest(
    async (params: ParkLot.AddParkParams, onSuccess?: () => void) => {
      try {
        const res = await ParkLot.dispatchAddParkApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    dispatchAddPark,
    loading
  }
}

export function useDeleteParkApi() {
  const dispatchDeletePark = useCallback(async (params: { id: number }, onSuccess?: () => void) => {
    try {
      const res = await ParkLot.deleteParkApi(params)
      const { code } = res
      if (code === 200) {
        onSuccess?.()
      }
    } catch (err) {}
  }, [])

  return {
    dispatchDeletePark,
  }
}

export function useModifyParkApi() {
  const { run: dispatchModifyPark, loading } = useRequest(
    async (params: ParkLot.AddParkParams, onSuccess?: () => void) => {
      try {
        const res = await ParkLot.modifyParkApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    dispatchModifyPark,
    loading
  }
}

export function useParkRecordAPi() {
  const [total, setTotal] = useState(0)
  const [parkRecordList, setPackRecordList] = useState<ParkLot.ListType[]>([])

  const { run: fetchParkRecordList, loading } = useRequest(async (params: ParkLot.FetchParkRecordParams) => {
    try {
      const res = await ParkLot.fetchParkRecordApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setPackRecordList(data.data)
      }
    } catch (err) {}
  }, { manual: true })

  return {
    total,
    parkRecordList,
    fetchParkRecordList,
    loading
  }
}

export function useExportParkRecordAPi() {
  const { run: fetchExportParkRecordList, loading } = useRequest(async (params: ParkLot.FetchExportRecordParams) => {
    try {
      const res: any = await ParkLot.fetchExportParkRecordApi(params)
      if (res) {
        downloadExcel(res)
      }
    } catch (err) {}
  }, { manual: true })

  return {
    fetchExportParkRecordList,
    loading
  }
}

export function useErrorRecordAPi() {
  const [total, setTotal] = useState(0)
  const [ErrorRecordList, setErrorRecordList] = useState<ParkLot.ListType[]>([])

  const { run: fetchErrorRecordList, loading } = useRequest(async (params: ParkLot.FetchParkRecordParams) => {
    try {
      const res = await ParkLot.fetchErrorRecordApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setErrorRecordList(data.data)
      }
    } catch (err) {}
  }, { manual: true })

  return {
    total,
    ErrorRecordList,
    fetchErrorRecordList,
    loading
  }
}

export function useExportErrorRecordAPi() {
  const { run: fetchExportErrorRecordList, loading } = useRequest(
    async (params: ParkLot.FetchExportRecordParams) => {
      try {
        const res: any = await ParkLot.fetchExportErrorRecordApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    fetchExportErrorRecordList,
    loading
  }
}

export function useErrorOpenRecordAPi() {
  const [total, setTotal] = useState(0)
  const [errorOpenList, setErrorOpenList] = useState<ParkLot.ListType[]>([])

  const { run: fetchErrorOpenList, loading } = useRequest(async (params: ParkLot.FetchErrorOpenParams) => {
    try {
      const res = await ParkLot.fetchErrorOpenRecordApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setErrorOpenList(data.data)
      }
    } catch (err) {}
  }, { manual: true })

  return {
    total,
    errorOpenList,
    fetchErrorOpenList,
    loading
  }
}

export function useExportErrorOpenAPi() {
  const { run: fetchExportErrorOpenList, loading } = useRequest(
    async (params: ParkLot.FetchExportErrorOpenParams) => {
      try {
        const res: any = await ParkLot.fetchExportErrorOpenRecordApi(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    fetchExportErrorOpenList,
    loading
  }
}

export function usePayListAPi() {
  const [total, setTotal] = useState(0)
  const [PayList, setPayList] = useState<ParkLot.PayListType[]>([])

  const { run: fetchPayList, loading } = useRequest(async (params: ParkLot.FetchPayListParams) => {
    try {
      const res = await ParkLot.fetchPayListRecordApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setPayList(data.data)
      }
    } catch (err) {}
  }, { manual: true })

  return {
    total,
    PayList,
    fetchPayList,
    loading
  }
}

export type ParkDetailType = 'equipmentd' | 'inAndOut' | 'parkingSpace'

export function useParkDetailAPi() {
  const [total, setTotal] = useState(0)
  const [ParkDetailList, setParkDetailList] = useState([])

  const { run: fetchParkDetailList, loading } = useRequest(async (params, type: ParkDetailType) => {
    try {
      let dispatch = ParkLot.fetchEquipmentdListRecordApi
      if (type === 'parkingSpace') {
        dispatch = ParkLot.fetchParkingSpaceRecordApi
        delete params.projectId
      }
      if (type === 'inAndOut') {
        dispatch = ParkLot.fetchInAndOutRecordApi
        delete params.projectId
      }
      if (type === 'equipmentd') {
        delete params.parkId
      }

      const res: any = await dispatch(params)

      const { code, data } = res
      if (code === 200) {
        setTotal(data ? data.total : 0)
        setParkDetailList(data ? data.data : [])
      } else {
        setParkDetailList([])
        setTotal(0)
      }
    } catch (err) {}
  }, { manual: true })

  return {
    total,
    ParkDetailList,
    fetchParkDetailList,
    loading
  }
}

export function useTempChargeAPi() {
  const [defaultVal] = useState({
    cashAmount: '',
    tranAmount: '',
    deductedAmount: '',
    inTime: '',
    inLaneName: '',
    plate: '',
  })

  const [tempChargeInfo, setTempChargeInfo] = useState(defaultVal)

  const { runAsync: fetchTempChargeInfo, loading } = useRequest(
    async (params: ParkLot.FetchTempChargeParams, onSuccess?: () => void, onError?: () => void) => {
      try {
        const res: any = await ParkLot.fetchTempChargeApi(params)
        const { code, data } = res
        if (code === 200) {
          setTempChargeInfo(data)
          onSuccess?.()
        } else {
          setTempChargeInfo(defaultVal)
          onError?.()
          message.warning({
            content: res.message,
            className: 'larger',
            style: { marginTop: '178px' },
            duration: 2,
          })
        }
      } catch (err) {}
    },
    { manual: true }
  )

  return {
    tempChargeInfo,
    fetchTempChargeInfo,
    loading
  }
}

export function useTempChargeSaveApi() {
  const dispatchTempChargeSave = useCallback(
    async (params: ParkLot.TempChargeSaveParams, onSuccess?: () => void) => {
      try {
        const res = await ParkLot.dispatchTempChargeSaveApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    [],
  )

  return {
    dispatchTempChargeSave,
  }
}

export function usePayStatisticsAPi() {
  const [totalAmount, setTotalAmount] = useState(0)
  const [totalVehicles, setTalVehicles] = useState(0)

  const fetchPayStatistics = useCallback(
    async (params: ParkLot.FetchTempChargeStatisticsParams) => {
      try {
        const res: any = await ParkLot.fetchTempChargeStatisticsApi(params)
        const { code, data } = res
        if (code === 200) {
          setTotalAmount(data.totalAmount)
          setTalVehicles(data.totalVehicles)
        }
      } catch (err) {}
    },
    [],
  )

  return {
    totalAmount,
    totalVehicles,
    fetchPayStatistics,
  }
}

// 同步进出场记录
export function useSyncParkRecordApi() {
  const { run: dispatchSyncParkRecord, loading } = useRequest(
    async (params: ParkLot.SyncParkRecordParams, onSuccess?: () => void) => {
      try {
        const res = await ParkLot.syncParkRecordApi(params)
        const { code } = res
        if (code === 200) {
          onSuccess?.()
        }
      } catch (err) {}
    },
    { manual: true }
  )
  return {
    dispatchSyncParkRecord,
    loading
  }
}

export function useLotPicApi() {
  const [lotPics, setLotPics] = useState<ParkLot.LotPicType>()
  const { runAsync: lotPicToBase64, loading } = useRequest(async (params: ParkLot.LotPicType) => {
    try {
      const res = await ParkLot.lotPicToBase64Api(params)
      const { code, data } = res
      if (code === 200) {
        console.log(data)
        setLotPics(data)
        // // data:image/png;base64,
        // if (data) {
        //   Object.keys(data)?.forEach(key => {
        //     if (data[key]) {
        //       data[key] = `data:image/jpg;base64,${data[key]}`
        //     }
        //   })
        // }
        return data
      }
    } catch (err) {}
  }, { manual: true })
  return {
    lotPicToBase64,
    lotPics,
    loading
  }
}
