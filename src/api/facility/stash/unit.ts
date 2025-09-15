/*
 * @Author:liuyue
 * @Date: 2023-07-05 11:41:31
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-05 15:20:56
 * @Description:计量单位
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, POSTFORM } from '@/utils/request'

export type UnitPage = PageType

/** 分页查询 */
export const fetchUnitPagesApi = (params: UnitPage) => {
  return GET('/facility/unitOfMeasurement/page', params)
}

export type AddUnit = {
  allowDecimal: number
  deleteFlag?: number
  id?: number
  unitName: string
}
/** 添加或修改 */
export const addUnitApi = (params: AddUnit) => {
  return POST('/facility/unitOfMeasurement/saveOrUpdate', params)
}

/** 删除 */
export const deleteUnitApi = (params: { id: number }) => {
  return GET('/facility/unitOfMeasurement/delete', params)
}

/** 导出模板 */
export const downloadUnitTemplate = () => {
  return GET('/facility/unitOfMeasurement/exportExcelTemplate', undefined, 'blob')
}

//导入
export const dispatchImportUnitExcelApi = (params: { file: File }) => {
  return POSTFORM('/facility/unitOfMeasurement/importExcel', params, 'blob')
}
