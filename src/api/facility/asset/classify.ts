/*
 * @Author: linqibin
 * @Date: 2023-06-06 16:16:55
 * @LastEditors: linqibin
 * @LastEditTime: 2023-06-19 11:11:07
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, POSTFORM } from '@/utils/request'

export type ReqAssetClassifyTree = {
  searchKey?: string
}

export type ResAssetClassifyTree = {
  id: number
  key: number
  title: string
  tenantId: number
  projectId: number
  projectName: string
  label: string
  code: string
  /** 资产分类级别，1：一级分类，2：二级分类，3：三级分类，4：四级分类 */
  level: number
  parentId: number
  parentName: string
  /** 是否是默认项;0-默认，1-非默认；默认选项不能删除 */
  isDefault: number
  /** 分类属性，1：系统，2：品类，3：其他 */
  assetTag: number
  assetTagName: string
  /** 资产属性，1：重要，2：一般，3：其他 */
  assetProperty: number
  assetPropertyName: string
  hasChild: boolean
  children: ResAssetClassifyTree[] | null
  parentAssetTag: number
}
/** 树形查询资产分类 */
export const getAssetClassifyTreeApi = (params: ReqAssetClassifyTree) => {
  return GET<ResAssetClassifyTree[]>('/facility/assetClassification/getTree', params)
}

export type ReqAddAssetClassify = {
  id: number
  tenantId: number
  /** 1新增同级，2新增下一级 */
  saveType: 1 | 2
  /** 此id级别，1：一级分类，2：二级分类，3：三级分类，4：四级分类 */
  level: number
  label: string
  parentId: number
  parentName: string
  /** 分类属性，1：系统，2：品类，3：其他 */
  assetTag: number
  assetTagName: string
  /** 资产属性，1：重要，2：一般，3：其他 */
  assetProperty: number
  assetPropertyName: string
}

/** 新增资产分类 */
export const addAssetClassifyApi = (params: ReqAddAssetClassify) => {
  return POST('/facility/assetClassification/save', params)
}

export type ReqEditAssetClassify = {
  id: number
  /** 1表示编辑 */
  updateType: number
  tenantId: number
  label: string
  /** 分类属性，1：系统，2：品类，3：其他 */
  assetTag: number
  assetTagName: string
  /** 资产属性，1：重要，2：一般，3：其他 */
  assetProperty: number
  assetPropertyName: string
}

/** 编辑资产分类 */
export const editAssetClassifyApi = (params: ReqEditAssetClassify) => {
  return POST('/facility/assetClassification/update', params)
}

export type ReqDeleteAssetClassify = {
  id: number
  tenantId: number
}
/** 删除资产分类 */
export const deleteAssetClassifyApi = (params: ReqDeleteAssetClassify) => {
  return POST('/facility/assetClassification/delete', params)
}

/*******************表单配置************************/

export type ReqSelectedFields = {
  classificationId: number
  isCustom?: number
  searchKey?: string
}

export type ResFields = {
  id: number
  typeId: number
  tenantId: number
  projectId: number
  projectName: string
  name: string
  type: number
  typeName: string
  /** 是否必填，1：必填，0：非必填   is_custom    1自定义，0不是自定义 */
  isNull: number
  remark: string
  options: string
  sorting: number
  /** 1自定义，0不是自定义 */
  isCustom: number
  index: number
  /** 1-已选用 */
  isUsed: number
}

/** 查询已选字段列表 */
export const getSelectedFieldsApi = (params: ReqSelectedFields) => {
  return GET<ResFields[]>('/facility/asset-form-configures-field/getFieldListByFieldType', params)
}

export type RestDefaultFieldsType = {
  id: number
  tenantId: number
  projectId: number
  projectName: string
  name: string
  sorting: number
}
/** 查询默认类型列表 */
export const getDefaultFieldsTypeApi = () => {
  return GET<RestDefaultFieldsType[]>('/facility/asset-form-configures-field/getTypeList')
}

export type ReqDefaultFields = {
  typeId: number
  searchKey?: string
  classificationId: number
}
/** 根据默认类型查字段列表 */
export const getDefaultFieldsApi = (params: ReqDefaultFields) => {
  return GET<ResFields[]>('/facility/asset-form-configures-field/getFieldListByTypeId', params)
}

export type ReqCustomFields = {
  isCustom: 1
  searchKey?: string
  classificationId: number
}
/** 查询自定义字段列表 */
export const getCustomFieldsApi = (params: ReqCustomFields) => {
  return GET<ResFields[]>('/facility/asset-form-configures-field/getCustomFieldList', params)
}

export type ResFieldsType = {
  id: number
  parentId: number
  constantsType: string
  constantsValue: string
  constantsName: string
}

/** 查询字段类型列表 */
export const getFieldsTypeApi = () => {
  return GET<ResFieldsType[]>('/platform/common/getFieldTypeList', {
    constantsType: 'asset_form_configures_field.type',
  })
}

export type ReqAddCustomFields = {
  name: string
  type: number
}

/** 新增自定义字段 */
export const addCustomFieldsApi = (params: ReqAddCustomFields) => {
  return POST('/facility/asset-form-configures-field/saveCustomField', params)
}

export type ReqEditCustomFields = ReqAddCustomFields & {
  id: number
}
/** 编辑自定义字段 */
export const editCustomFieldsApi = (params: ReqEditCustomFields) => {
  return POST('/facility/asset-form-configures-field/updateCustomField', params)
}

/** 删除自定义字段 */
export const deleteCustomFieldsApi = (params: { id: number }) => {
  return POST('/facility/asset-form-configures-field/deleteCustomField', params)
}

export type ReqAddSelectedFields = {
  classificationId: number
  fieldIds: number[]
}

/** 新增选定字段 */
export const addSelectedFieldsApi = (params: ReqAddSelectedFields) => {
  return POST('/facility/asset-form-configures-field/saveField', params)
}

export type ReqDeleteSelectedFields = {
  classificationId: number
  id: number
}
/** 删除已选定字段 */
export const deleteSelectedFieldsApi = (params: ReqDeleteSelectedFields) => {
  return POST('/facility/asset-form-configures-field/deleteField', params)
}

export type ReqEditSelectedFields = {
  /** 必填修改和选项设置时必填 */
  id?: number
  /** 选项设置时必填 */
  options?: string
  /** 非必填、必填修改必填，是否必填，1：必填，0：非必填 */
  isNull?: number
  /** 上下移必填，id数只能是2个 */
  fieldIds?: number[]
}

/** 编辑已选定字段 */
export const editSelectedFieldsApi = (params: ReqEditSelectedFields) => {
  return POST('/facility/asset-form-configures-field/updateField', params)
}

/** 导入资产分类 */
export const importAssetClassifyApi = (params: { file: File }) => {
  return POSTFORM('/facility/assetClassification/importAssetClassification', params, 'blob')
}

/** 下载资产分类导入模板 */
export const downloadAssetClassifyTemplateApi = () => {
  return GET('/facility/assetClassification/exportExcel', {}, 'blob')
}

export type ResAssetExtraField = {
  classificationFieldId: number
  classificationId: number
  id: number
  typeId: number
  tenantId: number
  projectId: number
  projectName: string
  code: string
  name: string
  type: number
  typeName: string
  /** 是否必填，1：必填，0：非必填 */
  isNull: number
  remark: string
  options: string
  sorting: number
  /** 1自定义，0不是自定义 */
  isCustom: number
  /** 1，表示父类已使用 */
  isUsed: number
}
/** 根据最低级资产分类id查询扩展字段 */
export const getExtraFieldByClassificationIdApi = (params: { classificationId: number }) => {
  return GET<ResAssetExtraField[]>(
    '/facility/asset-form-configures-field/getParentChildFieldList',
    params,
  )
}
