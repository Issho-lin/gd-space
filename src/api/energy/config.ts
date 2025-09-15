import { GET, POST } from '@/utils/request'
// 能源类型
export type ReqEnergyTypeParams = { projectId: number; measureType?: number }
export type ResEnergyType = {
  id: number
  typeName: string
  typeCode: string
  measureType: number
  modelColor: string
  basicUnitKwh: string
  basicUnitMwh: string
  basicUnitGwh: string
  sort: number
  createId: number
  isDefault: 0 | 1 //0 可删除，1 不可删除
}
export const fetchEnergyTypeCfgAPageApi = (params: ReqEnergyTypeParams) => {
  return GET<ResEnergyType[]>('/platform/energy/typeConfig/getList', params)
}
export type ReqEnergyTypeUpdateParams = {
  projectId: number
  typeName: string
  typeCode: string
  measureType: number
  modelColor: string
  basicUnitKwh: string
  basicUnitMwh?: string
  basicUnitGwh?: string
  sort?: number
  id?: number
}
export const fetchEnergyTypeCfgUpdateApi = (params: ReqEnergyTypeUpdateParams) => {
  return POST('/platform/energy/typeConfig/saveOrUpdate', params)
}
export const fetchEnergyTypeCfgDelApi = (params: { id: number }) => {
  return POST('/platform/energy/typeConfig/delete', params)
}
// 能源分项
export type ReqEnergyItemParams = {
  projectId: number
  searchParam?: string
  typeConfigId?: number
}
export type ResEnergyItem = {
  id: number
  subItemLevel: number
  subItemTypeCode: string
  subItemTypeName: string
  typeConfigId: number
  hasChild: boolean
  parentId: number | null
  children?: ResEnergyItem[]
}
export const fetchEnergyItemCfgAPageApi = (params: ReqEnergyItemParams) => {
  return GET<ResEnergyItem[]>('/platform/energy/subItemTypeConfig/getTree', params)
}
export type ReqEnergyItemCreate = {
  parentId?: number
  projectId: number
  projectName: string
  subItemLevel?: number
  subItemTypeCode: string
  subItemTypeName: string
  typeConfigId: number
}
export const fetchEnergyItemCreateApi = (params: ReqEnergyItemCreate) => {
  return POST('/platform/energy/subItemTypeConfig/save', params)
}
export type ReqEnergyItemUpdate = {
  id: number
  parentId?: number
  projectId: number
  subItemLevel: number
  subItemTypeName: string
}
export const fetchEnergyItemUpdateApi = (params: ReqEnergyItemUpdate) => {
  return POST('/platform/energy/subItemTypeConfig/update', params)
}
export type ReqEnergyItemDelete = {
  id: number
}
export const fetchEnergyItemDeleteApi = (params: ReqEnergyItemDelete) => {
  return POST('/platform/energy/subItemTypeConfig/delete', params)
}
// 字段配置

export type ReqEnergyFieldList = { projectId: number; searchKey?: string }
export type ResEnergyFieldList = {
  id: number
  projectId: number
  fieldName: string
  fieldCode: string
  fieldType: number
  initializeType: number
  unit: string
  options?: { optionVal: string; optionName: string }[]
}
export const fetchEnergyFieldListApi = (params: ReqEnergyFieldList) => {
  return GET<ResEnergyFieldList[]>('/platform/energy/configField/getList', params)
}

export type ReqEnergyFieldCreate = {
  projectId: number
  fieldName: string
  fieldCode: string
  fieldType: 0 | 1 | 2 | 3 | 4 | 5 | 6
  initializeType: 0 | 1
  unit: string
  options?: {
    optionName: string
    optionVal: string
  }[]
}
export const fetchEnergyFieldCreateApi = (params: ReqEnergyFieldCreate) => {
  return POST('/platform/energy/configField/save', params)
}
export type ReqEnergyFieldUpdate = {
  id: number
  projectId: number
  fieldName: string
  fieldCode: string
  fieldType: 0 | 1 | 2 | 3 | 4 | 5 | 6
  initializeType: 0 | 1
  unit: string
  options?: {
    optionName: string
    optionVal: string
  }[]
}
export const fetchEnergyFieldUpdateApi = (params: ReqEnergyFieldUpdate) => {
  return POST('/platform/energy/configField/update', params)
}
export const fetchEnergyFieldDeleteApi = (params: { id: number }) => {
  return POST('/platform/energy/configField/delete', params)
}

export type ReqEnergyFormUpdate = {
  projectId: number
  subItemTypeId: number
  fieldList: number[]
}
export const fetchEnergyFormUpdateApi = (params: ReqEnergyFormUpdate) => {
  return POST('/platform/energy/subItemTypeField/select', params)
}
// 表单配置
export type ReqEnergyFormList = { subItemTypeId: number }
export type ResEnergyFormList = {
  id: number
  fieldVO: ReqEnergyFieldUpdate
  fromId: number
  projectId: number
  required: number
  sort: number
  status: number
  subItemTypeId: number
}
export const fetchEnergyFormListApi = (params: ReqEnergyFormList) => {
  return GET<ResEnergyFormList[]>('/platform/energy/subItemTypeField/getFieldList', params)
}
export const fetchEnergyFormDeleteApi = (params: { id: number }) => {
  return POST('/platform/energy/subItemTypeField/deleteField', params)
}
export const fetchEnergyFormStatusApi = (params: { id: number; status: number }) => {
  return POST('/platform/energy/subItemTypeField/updateStatus', params)
}
export const fetchEnergyFormRequiredApi = (params: { id: number; required: number }) => {
  return POST('/platform/energy/subItemTypeField/updateRequired', params)
}
export type ReqEnergyFormSort = {
  id: number
  sort: number
}[]
export const fetchEnergyFormSortApi = (params: ReqEnergyFormSort) => {
  return POST('/platform/energy/subItemTypeField/updateSort', params)
}
// 能源换算
export type ReqEnergyConverParams = {
  projectId: number
  pageSize: number
  pageNum: number
}
export type ResEnergyConver = {
  id: number
  energyType: string
  standardCoalConversionCoefficient: string
  carbonEmissionConversionCoefficient: string
  remark: string
}
export const fetchEnergyConverPageApi = (params: ReqEnergyConverParams) => {
  return GET<{ total: number; data: ResEnergyConver[] }>(
    '/platform/energy/energyConversionConfiguration/page',
    params,
  )
}
export type ReqEnergyConverAddParams = {
  projectId: number
  energyTypeId?: number
  measureType?: number
  standardCoalConversionCoefficient?: number
  carbonEmissionConversionCoefficient?: number
  remark?: string
}
export const fetchEnergyConverAddApi = (params: ReqEnergyConverAddParams) => {
  return POST('/platform/energy/energyConversionConfiguration/add', params)
}
export type ReqEnergyConverUpdateParams = ReqEnergyConverAddParams & {
  id: number
}
export const fetchEnergyConverUpdateApi = (params: ReqEnergyConverUpdateParams) => {
  return POST('/platform/energy/energyConversionConfiguration/update', params)
}

export const fetchEnergyConverDelApi = (params: { id: number }) => {
  return POST('/platform/energy/energyConversionConfiguration/delete', params)
}

// 能源计费
export type ReqEnergyChargeParams = {
  projectId: number
  energyTypeId?: number
  searchKey?: string
  pageSize: number
  pageNum: number
}
export type ResEnergyCharge = {
  id: number
  energyType: string
  peakFlatValley: number
  timePeriodName: string
  statisticalPeriod
  customDays: string
  statisticalTimePeriod: string
  timePeriodPrice: number
}
export const fetchEnergyChargePageApi = (params: ReqEnergyChargeParams) => {
  return GET<{ total: number; data: ResEnergyCharge[] }>(
    '/platform/energy/billingConfiguration/page',
    params,
  )
}
export type ReqEnergyChargeAddParams = {
  projectId: number
  energyTypeId: number
  peakFlatValley: number
  timePeriodName: string
  timePeriodPrice: number
  statisticalPeriod: number
  statisticalTimePeriod: string
  customDays: string
}
export const fetchEnergyChargeAddApi = (params: ReqEnergyChargeAddParams) => {
  return POST('/platform/energy/billingConfiguration/add', params)
}
export type ReqEnergyChargeUpdateParams = ReqEnergyChargeAddParams & {
  id: number
}
export const fetchEnergyChargeUpdateApi = (params: ReqEnergyChargeUpdateParams) => {
  return POST('/platform/energy/billingConfiguration/update', params)
}

export const fetchEnergyChargeDelApi = (params: { id: number }) => {
  return POST('/platform/energy/billingConfiguration/delete', params)
}
