import { GET, POST } from '@/utils/request'
export type SubitemField = {
  fieldCode: string
  fieldValue: string
  fieldValueName: string
}
// 模板列表
export type ReqEnergyTemplatePageData = PageType & {
  searchKey?: string
  energyTypeId?: string
  projectId: number
  templateStatus?: 0 | 1
}
export type ResEnergyTemplatePageData = {
  id: number
  templateName: string
  energyTypeId: number
  templateStatus: 1 | 0
  projectId: number
  projectName: string
  imgUrl: string
  showImgUrl: string
}
export const fetchEnergyTemplatePageApi = (params: ReqEnergyTemplatePageData) => {
  return GET<{ total: number; data: ResEnergyTemplatePageData[] }>(
    '/platform/energy/template/page',
    params,
  )
}

export type ReqEnergyTemplateCreate = {
  projectId: number
  projectName: string
  templateName: string
  energyTypeId: number
}
export const fetchEnergyTemplateCreateApi = (params: ReqEnergyTemplateCreate) => {
  return POST<number>('/platform/energy/template/add', params)
}
export const fetchEnergyTemplateDeleteApi = (params: { id: number }) => {
  return POST('/platform/energy/template/delete', params)
}
export const fetchEnergyTemplateCopyApi = (params: { templateId: number }) => {
  return POST<number>('/platform/energy/template/copyAndAdd', params)
}

// 模板树
export type ReqEnergyGraphTreeData = {
  templateId: number
}
export type EnergyGraphFieldVOList = {
  id: number
  templateSubitemId: number
  fieldCode: string
  fieldValue: string
  fieldValueUrl?: string
}
export type ResEnergyGraphTreeData = {
  id: string
  templateId: number
  subItemName: string
  level: number
  subTypeCode: string
  parentId?: string
  hasChild: boolean
  fieldVOList: EnergyGraphFieldVOList[]
  children: ResEnergyGraphTreeData[]
}
// 模板树 数据查询
export const fetchEnergyGraphTreeDataApi = (params: ReqEnergyGraphTreeData) => {
  return GET<ResEnergyGraphTreeData>('/platform/energy/template/templateTree', params)
}
export type ReqEnergyGraphTreeDataUpdata = {
  id: number
  templateStatus: number
  imgUrl: string
}
// 模板树 分布OR草稿
export const fetchEnergyGraphTreeDataUpdateApi = (params: ReqEnergyGraphTreeDataUpdata) => {
  return POST('/platform/energy/template/updateTemplateStatus', params)
}
// 模板树 创建OR编辑树节点

export type ReqEnergyGraphTreeDataEdit = {
  id?: string
  templateId: number
  parentId?: string
  subItemName: string
  subTypeCode: string
  level: number
  addTemplateSubitemFieldList: SubitemField[]
}
export const fetchEnergyGraphTreeDataEditApi = (params: ReqEnergyGraphTreeDataEdit) => {
  return POST('/platform/energy/template/updateTemplateSubItem', params)
}
// 模板树 剪切粘贴树节点
export type ReqEnergyGraphTreeCut = {
  cutId: string
  pasteId: string
}
export const fetchEnergyGraphTreeDataCutApi = (params: ReqEnergyGraphTreeCut) => {
  return POST('/platform/energy/template/cutAndPaste', params)
}
// 模板书 删除节点
export type ReqEnergyGraphTreeDel = {
  subItemId: string
}
export const fetchEnergyGraphTreeDataDelApi = (params: ReqEnergyGraphTreeDel) => {
  return POST('/platform/energy/template/deleteSubItem', params)
}
export type ReqEnergyGraphTreeCite = {
  templateId: number
  pasteId: string
}
export const fetchEnergyGraphTreeDataCiteApi = (params: ReqEnergyGraphTreeCite) => {
  return POST('/platform/energy/template/copyAndAddWhenEdit', params)
}

// 模型接口
export type ReqGraphModelPage = PageType & {
  projectId: number
  energyTypeId?: number
  searchKey?: string
  modelStatus?: number
}
export type ResGraphModelItem = {
  id: number
  imgUrl: string
  modelName: string
  isTop: 0 | 1
}
// 模型接口 模型分页
export const fetchEnergyGraphModelPageDataApi = (params: ReqGraphModelPage) => {
  return GET<{ total: number; data: ResGraphModelItem[] }>('/platform/energy/model/page', params)
}
export type ReqGraphModelCreate = {
  energyTypeId: number
  modelName: string
  projectId: number
  projectName: string
}
// 模型接口 模型新增
export const fetchEnergyGraphModelCreateApi = (params: ReqGraphModelCreate) => {
  return POST<number>('/platform/energy/model/add', params)
}

// 模型接口 模型删除
export const fetchEnergyGraphModelDeleteApi = (params: { modelId: number }) => {
  return POST('/platform/energy/model/delete', params)
}
export type fieldVOList = {
  id: number
  modelSubitemId: number
  fieldCode: string
  fieldValue: string
  fieldValueUrl?: string
}
export type equipmentVOList = {
  id: number
  modelSubitemId: number
  deviceId: string
  deviceName: string
  deviceCode: string
  readParameter: number
  calculationMethod: string //addition:加，subtraction：减
  calculateProportion: string
}
export type ResGraphModelTreeData = {
  id: string
  modelId: number
  subItemName: string
  subTypeCode: string
  statisticType: number // 1|2|3
  expression: string
  level: number
  parentId: string
  hasChild: boolean
  lossRate: string
  lossValue: string
  energyConsumption: number
  fieldVOList: fieldVOList[]
  equipmentVOList: equipmentVOList[]
  children: ResGraphModelTreeData[]
}
// 模型接口 模型书查询
export const fetchEnergyModelTreeDataApi = (params: { modelId: number; queryDate?: string }) => {
  return GET<ResGraphModelTreeData>('/platform/energy/model/modelTree', params)
}

export type ReqModelCreate = {
  id?: string
  modelId: number
  subItemName: string
  subTypeCode: string
  level: number
  parentId?: string
  addModelSubitemFieldRequestList: SubitemField[]
}
export const fetchEnergyModelCreateApi = (params: ReqModelCreate) => {
  return POST('/platform/energy/model/updateModelSubItem', params)
}
export const fetchEnergyModelDeleteNodeApi = (params: { subItemId: string }) => {
  return POST('/platform/energy/model/deleteSubItem', params)
}
// 模型接口  查询设备分页
export type ReqEnergyModelDevicePage = PageType & {
  searchKey?: string
  projectId?: number
  typeCode?: string
  subCategoryId: string
}
export type ResEnergyModelDevicePage = {
  id: number
  deviceId: string
  deviceCode: string
  deviceName: string
  productName: string
  subCategoryName: string
}
export const fetchEnergyModelDevicePageApi = (params: ReqEnergyModelDevicePage) => {
  return GET<{ total: number; data: ResEnergyModelDevicePage[] }>('/platform/device/page', params)
}
// 模型接口  新增关联计量表
export type ReqEnergyModelCreateCalculate = {
  modelSubitemId: string
  meteringEquipmentDeviceList: {
    deviceId: string
    deviceName: string
    deviceCode: string
  }[]
}
export const fetchEnergyModelCalculateCreateApi = (params: ReqEnergyModelCreateCalculate) => {
  return POST<equipmentVOList[]>('/platform/energy/model/addMeteringEquipment', params)
}

// 模型接口  编辑关联计量表
export type ReqEnergyModelCalculateUpdate = {
  id: number
  readParameter: any
  calculationMethod: string
  calculateProportion: string
}
export const fetchEnergyModelCalculateUpdateApi = (params: ReqEnergyModelCalculateUpdate) => {
  return POST('/platform/energy/model/updateMeteringEquipmentDevice', params)
}
// 模型接口  删除关联计量表
export type ReqEnergyModelCalculateDelete = {
  id: number
}
export const fetchEnergyModelCalculateDeleteApi = (params: ReqEnergyModelCalculateDelete) => {
  return POST('/platform/energy/model/deleteMeteringEquipmentDevice', params)
}

// 根据分项id获取 分项属性
export type ResSubitemProperty = {
  id: string
  parentName: string
  subItemName: string
  subTypeCode: string
  parentId: string
  level: number
  modelId: number
  fieldVOList: {
    id: number
    modelSubitemId: number
    fieldCode: string
    fieldValue: string
    fieldValueUrl?: string
  }[]
}
export const fetchSubitemPropertyByIdApi = (params: { subItemId: string }) => {
  return GET<ResSubitemProperty>('/platform/energy/model/modelField', params)
}
// 根据分项id获取 分项计量配置
export type ResSubitemConfigura = {
  statisticType: number
  expression: string
  level: number
  hasChild: boolean
  equipmentVOList: equipmentVOList[]
}
export const fetchSubitemConfiguraByIdApi = (params: { subItemId: string }) => {
  return GET<ResSubitemConfigura>('/platform/energy/model/meteringEquipment', params)
}
// 模型管理 - 发布模型或保存草稿
export type ReqEnergyModelrelease = {
  modelId: number
  modelStatus: number
}
export const fetchEnergyModelreleaseApi = (params: ReqEnergyModelrelease) => {
  return POST('/platform/energy/model/updateModelStatus', params)
}

// 模型管理 - 复制模型新增
export const fetchEnergyModelCopyApi = (params: { modelId: number }) => {
  return POST<number>('/platform/energy/model/copyAdd', params)
}
// 模型管理 - 剪切模型新增
export const fetchEnergyModelCutApi = (params: { cutId: string; pasteId: string }) => {
  return POST('/platform/energy/model/cutAndPasteModel', params)
}
// 模型管理 - 模型编辑复制模板添加
export const fetchEnergyModelCopyTempApi = (params: { templateId: number; pasteId: string }) => {
  return POST('/platform/energy/model/copyAddWhenUpdateModel', params)
}
// 模型管理 - 查询模型列表
export type ReqEnergyModelList = {
  projectId: number
  searchKey?: string
  groupId?: number
}
export type ResEnergyModelList = {
  id: number
  modelName: string
}
export const fetchEnergyModelListApi = (params: ReqEnergyModelList) => {
  return GET<ResEnergyModelList[]>('/platform/energy/model/list', params)
}

export type ReqMeteringEquipment = {
  modelSubitemId: string
  statisticType: number
  expression?: string
}
export const fetchMeteringEquipment = (params: ReqMeteringEquipment) => {
  return POST('/platform/energy/model/updateMeteringEquipment', params)
}

export type ReqEnergyModelLine = {
  subItemId: string
  queryDate: string
}
export type ResEnergyModelLine = {
  dayTime: number
  usedDegrees: string
}
export const fetchEnergyModelLineApi = (params: ReqEnergyModelLine) => {
  return GET<ResEnergyModelLine[]>('/platform/energy/model/sevenDaysEnergyConsumption', params)
}

export const fetchEnergyModelTopApi = (params: { modelId: number; isTop: number }) => {
  return POST('/platform/energy/model/top', params)
}
export const fetchEnergytemplateTopApi = (params: { id: number; isTop: number }) => {
  return POST('/platform/energy/template/top', params)
}
export const fetchEnergyModelByTemplateApi = (params: { templateId: number }) => {
  return POST<number>('/platform/energy/model/copyAddByTemplate', params)
}
