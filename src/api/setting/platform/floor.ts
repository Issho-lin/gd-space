/*
 * @Author: liuyue
 * @Date: 2023-02-03 09:22:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-18 11:45:28
 * @Description: 楼层管理接口
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { GET, POST, POSTFORM } from '@/utils/request'

export type FetchListParams = {
  searchKey?: number
  pageNum?: number
  pageSize?: number
}

export type ListType = {
  orgId: number
  orgName: string
  status: string
  parentName: string
}

export type UpdateOrAddParams = {
  projectId?: number
  buildingId?: string
  floorName: string
  floorId?: number
  floorCode: number
}

export const fetchFloorListApi = (params: FetchListParams) => {
  return GET<{
    total: number
    data: ListType[]
  }>('/account/floor/page', params)
}

export const dispatchAddFloorApi = (params: UpdateOrAddParams) => {
  return POST('/account/floor/saveFloorInfo', params)
}

export const dispatchUpdateFloorApi = (params: UpdateOrAddParams) => {
  return POST('/account/floor/update', params)
}

export const dispatchDeleteFloorApi = (params: { floorId: number }) => {
  return GET('/account/floor/delete', params)
}

//导出模板
export const dispatchExportFloorExcelTemplateApi = () => {
  return GET('/account/floor/exportExcel', undefined, 'blob')
}

//导入楼层数据
export const dispatchImportFloorExcelApi = (params: { file: File }) => {
  return POSTFORM('/account/floor/import', params, 'blob')
}
