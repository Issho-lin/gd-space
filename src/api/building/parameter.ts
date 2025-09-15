/*
 * @Author: liuyue
 * @Date: 2023-02-23 14:27:54
 * @LastEditors: liuyue
 * @LastEditTime: 2023-03-20 17:40:38
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, DELETE } from '@/utils/request'

/**
 * 统计指标-查询
 */
export type fetchStatisticalIndexParams = {
  pageSize: number
  pageNum: number
  projectId: number
  indexName?: string
}

export const fetchStatisticalIndexApi = (params: fetchStatisticalIndexParams) => {
  return GET('/platform/ibms/statisticalIndex/page', params)
}

/**
 * 统计指标-新增
 */
export type addStatisticalIndexParams = {
  projectId: number
  indexName: string
  runningFlag: number
  sort: number
  devIdList: number[]
}

export const addStatisticalIndexApi = (params: addStatisticalIndexParams) => {
  return POST('/platform/ibms/statisticalIndex/add', params)
}

/**
 * 统计指标-编辑
 */
export type updateStatisticalIndexParams = {
  id: number
  projectId: number
  indexName: string
  runningFlag: number
  sort: number
  devIdList: number[]
}

export const updateStatisticalIndexApi = (params: updateStatisticalIndexParams) => {
  return POST('/platform/ibms/statisticalIndex/update', params, 'json', { __NO_SURVEY__: true })
}

/**
 * 统计指标-删除
 */
export const delStatisticalIndexApi = (params: { id: number }) => {
  return DELETE(`/platform/ibms/statisticalIndex/del/${params.id}`)
}

/**
 * 显示指标
 */
export type showStatisticalIndexParams = {
  projectId: number
  runningFlag: number
  id: number
}

export const showStatisticalIndexApi = (params: showStatisticalIndexParams) => {
  return POST('/platform/ibms/statisticalIndex/show', params)
}

/**
 * 统计指标编辑里面的分页
 */
export type fetchPageInUpdateParams = {
  pageSize: number
  pageNum: number
  projectId: number
  id: number
}

export const fetchPageInUpdateApi = (params: fetchPageInUpdateParams) => {
  return GET('/platform/ibms/statisticalIndex/pageInUpdate', params)
}

export interface FetchBuildDevListParams extends PageType {
  searchKey?: string
  categoryId: string
  subCategoryId?: string
  projectId: number
  buildingId?: number
}

/** 楼栋关联设备分页查询 */
export const fetchBuildDeviceListApi = (params: FetchBuildDevListParams) => {
  return GET('/platform/ibms/statisticalIndex/ibmsNoBingDevice/page', params)
}

// 删除指标设备
export const deleteDeviceApi = (params: { id: string }) => {
  return DELETE(`/platform/ibms/indexDevice/del/${params.id}`)
}
