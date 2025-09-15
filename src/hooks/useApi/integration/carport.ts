/*
 * @Author: linqibin
 * @Date: 2023-02-09 09:41:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 15:21:28
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import { Carport } from '@/api/integration'
import { message } from 'antd'
import { downloadExcel } from '@/utils/file'
import { useRequest } from 'ahooks'

export function useParkingApi() {
  const [parkingOpt, setParkingOpt] = useState<OptionsType[]>([])
  /** 车场下拉 */
  const fetchParkingOpt = useCallback(async (params: { projectId: number }) => {
    try {
      const res = await Carport.fetchParkingOptApi(params)
      const { code, data } = res
      if (code === 200) {
        setParkingOpt(
          data.map((item) => ({
            label: item.name,
            value: item.id,
            code: item.code,
          })),
        )
      }
    } catch (error) {}
  }, [])

  const [parkingAreaOpt, setParkingAreaOpt] = useState<OptionsType[]>([])
  /** 车场区域下拉 */
  const fetchParkingAreaOpt = useCallback(async (params: { parkingId: number }) => {
    try {
      const res = await Carport.fetchParkingAreaOptApi(params)
      const { code, data } = res
      if (code === 200) {
        setParkingAreaOpt(
          data.map((item) => ({
            label: item,
            value: item,
          })),
        )
      }
    } catch (error) {}
  }, [])
  return {
    parkingOpt,
    setParkingOpt,
    fetchParkingOpt,
    parkingAreaOpt,
    setParkingAreaOpt,
    fetchParkingAreaOpt,
  }
}

export function useCarportApi() {
  const [total, setTotal] = useState(0)
  const [carportList, setCarportList] = useState<Carport.CarportListType[]>([])
  /** 车位分页 */
  const { run: fetchCarportList, loading } = useRequest(async (params: Carport.FetchCarportListParams) => {
    try {
      const res = await Carport.fetchCarportListApi(params)
      const { code, data } = res
      if (code === 200) {
        setTotal(data.total)
        setCarportList(data.data)
      }
    } catch (error) {}
  }, { manual: true })

  /** 新增车位 */
  const dispatchAddCarport = useRequest(
    async (params: Carport.AddCarportParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Carport.addCarportApi(params)
        if (res.code) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    { manual: true }
  )

  /** 删除车位 */
  const dispatchDelCarport = useCallback(
    async (params: { id: number }, onSuccess?: VoidFunction) => {
      try {
        const res = await Carport.deleteCarportApi(params)
        if (res.code === 200) {
          onSuccess?.()
        }
      } catch (error) {}
    },
    [],
  )

  /** 导出车位 */
  const dispatchExportCarportList = useRequest(async (params: Carport.ExportCarportListParams) => {
    try {
      const res = await (<any>Carport.exportCarportListApi(params))
      if (res) {
        downloadExcel(res)
      }
    } catch (error) {}
  }, { manual: true })

  /** 导入车位 */
  const dispatchImportCarport = useCallback(
    async (params: Carport.ImportCarportParams, onSuccess?: VoidFunction) => {
      try {
        const res = await Carport.importCarportApi(params)
        if (res.data instanceof Blob) {
          message.warning('导入出错，详情请看错误信息文件')
          downloadExcel(res as any)
          return
        }
        onSuccess?.()
      } catch (error) {}
    },
    [],
  )
  return {
    total,
    carportList,
    loading,
    fetchCarportList,
    dispatchAddCarport,
    dispatchDelCarport,
    dispatchExportCarportList,
    dispatchImportCarport,
  }
}
