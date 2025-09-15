/*
 * @Author: linqibin
 * @Date: 2023-06-06 16:16:55
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-13 17:31:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, POSTFORM } from '@/utils/request'

export type ResStashClassifyTree = {
  id: number
  code: string
  classificationName: string
  stagnantPeriod: number
  projectId: number
  projectName: string
  /** 分类级别，1：一级分类，2：二级分类，3：三级分类，4：四级分类 */
  level: number
  parentId: number
  parentName: string
  /** 是否是默认项;0-默认，1-非默认；默认选项不能删除 */
  isDefault: number
  hasChild: boolean
  children: ResStashClassifyTree[] | null
}
/** 树形查询资产分类 */
export const getStashClassifyTreeApi = (params: { classificationName?: string }) => {
  return GET<ResStashClassifyTree[]>(
    '/facility/storehouse/storehouseClassification/getTree',
    params,
  )
}

export type ReqAddStashClassify = {
  /** 1：一级分类，2：二级分类，3：三级分类，4：四级分类 */
  level: number
  classificationName: string
  parentId: number
  parentName: string
}

/** 新增资产分类 */
export const addStashClassifyApi = (params: ReqAddStashClassify) => {
  return POST('/facility/storehouse/storehouseClassification/save', params)
}

export type ReqEditStashClassify = {
  id: number
  classificationName: string
}

/** 编辑资产分类 */
export const editStashClassifyApi = (params: ReqEditStashClassify) => {
  return POST('/facility/storehouse/storehouseClassification/update', params)
}

export type ReqDeleteStashClassify = {
  id: number
}
/** 删除资产分类 */
export const deleteStashClassifyApi = (params: ReqDeleteStashClassify) => {
  return POST('/facility/storehouse/storehouseClassification/delete', params)
}

export type setStashDormancy = {
  id: number
  stagnantPeriod: number
}

/** 设置呆滞期 */
export const setStashDormancyApi = (params: setStashDormancy) => {
  return POST('/facility/storehouse/storehouseClassification/editStagnantPeriod', params)
}

/** 导出模板 */
export const downloadClassifyTemplate = () => {
  return GET('/facility/storehouse/storehouseClassification/importExcelTemplate', undefined, 'blob')
}

//导入
export const dispatchImportClassifyExcelApi = (params: { file: File }) => {
  return POSTFORM('/facility/storehouse/storehouseClassification/importExcel', params, 'blob')
}
