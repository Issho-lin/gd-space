/*
 * @Author: liuyue
 * @Date: 2022-05-05 14:32:29
 * @LastEditors: liuyue
 * @LastEditTime: 2022-05-19 16:16:03
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { BuildingEnergy } from '@/api/community'
import { useCallback, useState } from 'react'
import { downloadExcel } from '@/utils/file'

//能耗概览-当日能耗统计
export function useTotalEnergyAPi() {
  const [totalEnergy, setTotalEnergy] = useState<any>()

  const fetchTotalEnergy = useCallback(async (params: BuildingEnergy.FetchEnergyParams) => {
    try {
      const res = await BuildingEnergy.FetchTotalEnergy(params)
      const { code, data } = res
      if (code === 200) {
        setTotalEnergy(data)
      }
    } catch (err) {}
  }, [])

  return {
    totalEnergy,
    fetchTotalEnergy,
  }
}

//能耗概览-分区域能耗统计
export function useAreaEnergyAPi() {
  const [areaEnergy, setAreaEnergy] = useState<any>([])

  const fetchAreaEnergy = useCallback(async (params: BuildingEnergy.FetchEnergyParams) => {
    try {
      const res = await BuildingEnergy.FetchAreaEnergy(params)
      const { code, data } = res
      if (code === 200) {
        setAreaEnergy(data)
      }
    } catch (err) {}
  }, [])

  return {
    areaEnergy,
    fetchAreaEnergy,
  }
}

//能耗概览-重点设备能耗
export function useFocusEnergyAPi() {
  const [focusEnergy, setFocusEnergy] = useState<any>([])

  const fetchFocusEnergy = useCallback(async (params: BuildingEnergy.FetchEnergyParams) => {
    try {
      const res = await BuildingEnergy.FetchFocusEnergy(params)
      const { code, data } = res
      if (code === 200) {
        setFocusEnergy(data)
      } else {
        setFocusEnergy([])
      }
    } catch (err) {}
  }, [])

  return {
    focusEnergy,
    fetchFocusEnergy,
  }
}

//能耗概览-分系统能耗
export function useTypeEnergyAPi() {
  const [typeEnergy, setTypeEnergy] = useState<any[]>([])

  const fetchTypeEnergy = useCallback(async (params: BuildingEnergy.FetchEnergyParams) => {
    try {
      const res: any = await BuildingEnergy.FetchTypeEnergy(params)
      const { code, data } = res
      if (code === 200) {
        setTypeEnergy(data)
      }
    } catch (err) {}
  }, [])

  return {
    typeEnergy,
    fetchTypeEnergy,
  }
}

//能耗统计表
export function useEnergyTableAPi() {
  const [energyTable, setEnergyTable] = useState<any[]>([])
  const [total, setTotal] = useState()

  const fetchEnergyTable = useCallback(async (params: BuildingEnergy.FetchEnergyTableParams) => {
    try {
      const res: any = await BuildingEnergy.FetchEnergyTable(params)
      const { code, data } = res
      if (code === 200) {
        setEnergyTable(data.data)
        setTotal(data.total)
      }
    } catch (err) {}
  }, [])

  return {
    total,
    energyTable,
    fetchEnergyTable,
  }
}

//能耗统计表详情-分项
export function useEnergyTableDetailAPi() {
  const [energyTableDetail, setEnergyTableDetail] = useState<any[]>([])

  const fetchEnergyTableDetail = useCallback(
    async (params: BuildingEnergy.FetchEnergyTableDetailParams) => {
      try {
        const res: any = await BuildingEnergy.FetchEnergyTableDetail(params)
        const { code, data } = res
        if (code === 200) {
          setEnergyTableDetail(data)
        }
      } catch (err) {}
    },
    [],
  )

  return {
    energyTableDetail,
    fetchEnergyTableDetail,
  }
}

//能耗统计表详情-重点设备
export function useFocusEnergyTableDetailAPi() {
  const [focusEnergyDetail, setFocusEnergyDetail] = useState<any>()

  const fetchFocusEnergyDetail = useCallback(
    async (params: BuildingEnergy.FetchFocusEnergyTableParams) => {
      try {
        const res: any = await BuildingEnergy.FetchFocusEnergyTableDetail(params)
        const { code, data } = res
        if (code === 200) {
          setFocusEnergyDetail(data[0] || [])
        } else {
          setFocusEnergyDetail([])
        }
      } catch (err) {}
    },
    [],
  )

  return {
    focusEnergyDetail,
    fetchFocusEnergyDetail,
  }
}

//能耗统计表导出
export function useExportEnergyTableAPi() {
  const exportEnergyTable = useCallback(async (params: BuildingEnergy.exportEnergyTableParams) => {
    try {
      const res: any = await BuildingEnergy.exportEnergyTable(params)
      if (res) {
        downloadExcel(res)
      }
    } catch (err) {}
  }, [])

  return {
    exportEnergyTable,
  }
}

//重点设备导出
export function useExportFocusEnergyTableAPi() {
  const exportFocusEnergyTable = useCallback(
    async (params: BuildingEnergy.exportFocusEnergyTableParams) => {
      try {
        const res: any = await BuildingEnergy.exportFocusEnergyTable(params)
        if (res) {
          downloadExcel(res)
        }
      } catch (err) {}
    },
    [],
  )

  return {
    exportFocusEnergyTable,
  }
}
