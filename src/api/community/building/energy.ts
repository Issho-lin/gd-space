/*
 * @Author: liuyue
 * @Date: 2022-05-05 14:32:20
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 14:22:10
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { POST } from '@/utils/request'

export type FetchEnergyParams = {
  date?: string
  projectId?: number
  type?: number
  energyTypeId?: number
}

//能耗概览-当日能耗统计
export const FetchTotalEnergy = (params: FetchEnergyParams) => {
  return POST('/platform/buildingControl/totalEnergy', params, 'json', { __NO_SURVEY__: true })
}

//能耗概览-分区域能耗统计
export const FetchAreaEnergy = (params: FetchEnergyParams) => {
  return POST('/platform/buildingControl/areaEnergy', params, 'json', { __NO_SURVEY__: true })
}

//能耗概览-重点设备能耗
export const FetchFocusEnergy = (params: FetchEnergyParams) => {
  return POST('/platform/buildingControl/focusEnergy', params, 'json', { __NO_SURVEY__: true })
}

//能耗概览-分系统能耗
export const FetchTypeEnergy = (params: FetchEnergyParams) => {
  return POST('/platform/buildingControl/typeEnergy', params, 'json', { __NO_SURVEY__: true })
}

export type FetchEnergyTableParams = {
  data: {
    projectId: number
    type: number
    date: string
    select: number
  }
  baseQueryVO: {
    pageNum: number
    pageSize: number
  }
}

//能耗统计表
export const FetchEnergyTable = (params: FetchEnergyTableParams) => {
  return POST('/platform/buildingControl/energyTable', params, 'json', { __NO_SURVEY__: true })
}

export type FetchEnergyTableDetailParams = {
  projectId: number
  type: number
  date: string
  energyConfigId: number
}

//能耗统计表详情-分项
export const FetchEnergyTableDetail = (params: FetchEnergyTableDetailParams) => {
  return POST('/platform/buildingControl/typeEnergyTableDetail', params, 'json', { __NO_SURVEY__: true })
}

export type FetchFocusEnergyTableParams = {
  data: {
    projectId: number
    type: number
    date: string
    select: number
    deviceId: number
  }
}

//能耗统计表详情-重点设备
export const FetchFocusEnergyTableDetail = (params: FetchFocusEnergyTableParams) => {
  return POST('/platform/buildingControl/focusEnergyTable', params, 'json', { __NO_SURVEY__: true })
}

export type exportEnergyTableParams = {
  data: {
    projectId: number
    type: number
    date: string
    select: number
  }
}

//能耗统计表导出
export const exportEnergyTable = (params: exportEnergyTableParams) => {
  return POST('/platform/buildingControl/exportEnergyTable', params, 'blob')
}

export type exportFocusEnergyTableParams = {
  data: {
    projectId: number
    type: number
    date: string
    select: number
    deviceId: number
  }
}

//能耗统计表详情导出-重点设备
export const exportFocusEnergyTable = (params: exportFocusEnergyTableParams) => {
  return POST('/platform/buildingControl/exportFocusEnergyTable', params, 'blob')
}
