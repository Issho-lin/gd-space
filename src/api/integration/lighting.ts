/*
 * @Author: linqibin
 * @Date: 2023-02-07 11:20:11
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 14:58:22
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { GET, POST, POSTENCODED } from '@/utils/request'

/******************自控策略开始***********************/
export type AddLightStrategyParams = {
  projectId: number
  strategyName: string
  strategyContent: string
  remark: string
}
/** 添加自控策略 */
export const addLightStrategyApi = (params: AddLightStrategyParams) => {
  return POST('/platform/light/strategy/add', params)
}

export type FetchStrategyListParams = PageType & { strategyName?: string }
export type StrategyContentType = {
  dateChoose: 'week' | 'custom'
  chooseData: (string | number)[]
  param: {
    param: string
    action: number
  }[]
}
export type StrategyListType = {
  id: number
  projectId: number
  strategyName: string
  controlNum: number
  strategyContent: string
  remark: string
  /** 是否绑定分组,0-未绑定,1-已绑定 */
  bindStatus: number
  strategyContentArr: StrategyContentType[]
}
/** 分页获取自控策略数据 */
export const fetchLightStrategyListApi = (params: FetchStrategyListParams) => {
  return GET<{
    total: number
    data: StrategyListType[]
  }>('/platform/light/strategy/page', params)
}

export type UpdateLightStrategyParams = {
  strategyId: number
  projectId: number
  strategyName: string
  strategyContent: string
  remark: string
}

/** 编辑自控策略 */
export const updateLightStrategyApi = (params: UpdateLightStrategyParams) => {
  return POST('/platform/light/strategy/update', params)
}

/** 删除自控策略 */
export const deleteLightStrategyApi = (params: { strategyId: number }) => {
  return GET('/platform/light/strategy/delete', params)
}
/******************自控策略结束***********************/

/******************回路分组开始***********************/
export type FetchLoopGroupParams = {
  pageNum: number
  pageSize: number
  loopGroupName?: string
  projectId?: number
}

/** 分页获取回路分组数据 */
export const fetchLoopGroupApi = (params: FetchLoopGroupParams) => {
  return GET('/platform/light/loopGroup/page', params)
}

export type AddOrUpdataLoopGroupParams = {
  projectId: number
  projectName: string
  loopGroupName: string
  remark?: string
  loopIdList: number[]
  groupId?: number
}

/** 添加回路分组 */
export const addLoopGroupApi = (params: AddOrUpdataLoopGroupParams) => {
  return POST('/platform/light/loopGroup/add', params)
}

/** 编辑回路分组 */
export const updataLoopGroupApi = (params: AddOrUpdataLoopGroupParams) => {
  return POST('/platform/light/loopGroup/edit', params)
}

/** 删除回路分组 */
export const deleteLoopGroupApi = (params: { groupId: number }) => {
  return GET('/platform/light/loopGroup/delete', params)
}

export type BindStrategyParams = {
  groupId: number
  strategyId: number
}

/** 绑定策略 */
export const bindStrategyApi = (params: BindStrategyParams) => {
  return POST('/platform/light/loopGroup/bindStrategy', params)
}

export type UnBindStrategyParams = {
  groupId: number
}

/** 解绑策略 */
export const unBindStrategyApi = (params: UnBindStrategyParams) => {
  return GET('/platform/light/loopGroup/unbindStrategy', params)
}

export type fetchStrategyListParams = {
  groupId: number
}

/** 获取策略集合 */
export const fetchStrategyListApi = (params: fetchStrategyListParams) => {
  return GET('/platform/light/loopGroup/getStrategyList', params)
}

export type fetchLoopByProjectIdParams = {
  projectId: number
}

/** 根据项目Id获取回路集合 */
export const fetchLoopByProjectIdApi = (params: fetchLoopByProjectIdParams) => {
  return GET('/platform/light/loop/getLoopByProjectId', params)
}

/******************回路分组结束***********************/

/******************回路管理开始***********************/
export interface FetchLoopListParams extends PageType {
  projectId: number
  loopGroupId?: number
  runStatus?: number
  searchKey?: string
}
export type LoopListType = {
  id: number
  loopName: string
  loopAddress: string
  status: number
}
/** 分页获取回路照明数据 */
export const fetchLightLoopListApi = (params: FetchLoopListParams) => {
  return GET<{
    total: number
    data: LoopListType[]
  }>('/platform/light/loop/page', params)
}

export type LightBatchSwitchParams = {
  loopIdList: number[]
  status: number
}
/** 一键开关 */
export const lightBatchSwitchApi = (params: LightBatchSwitchParams) => {
  return POST('/platform/light/loop/manyOnOrOff', params)
}

export type LightSwitchParams = {
  loopId: number
  status: number
}
/** 单个回路操作开关 */
export const lightSwitchApi = (params: LightSwitchParams) => {
  return POST('/platform/light/loop/onOrOff', params)
}

export type LightLoopGroupTreeType = {
  projectId: number
  projectName: string
  loopGroupList: {
    groupName: string
    groupId: number
  }[]
}
/** 获取回路分组树 */
export const fetchLightLoopGroupTreeApi = () => {
  return GET<LightLoopGroupTreeType[]>('/platform/light/loop/getLoopGroupTree')
}
/******************回路管理结束***********************/

export type ResProcessRateInfo = {
  statusDesc: string
  /** 操作来源：0-人工；1-定时任务 */
  source: number
  userId: number
  userName: string
  totalCount: number
  successCount: number
  processCount: number
  startTime: string
  endTime: string
  itemStatusList: {
    id: string
    name: string
    statusDesc: string
  }[]
}
/** 获取处理进度信息-暂定前端轮询时间间隔应在3s之内 */
export const getProcessRateInfoApi = (params: { projectId: number }) => {
  return GET<ResProcessRateInfo>('/platform/light/loop/getProcessRateInfo', params)
}

/** 取消一键开关 */
export const cancelLightControlApi = (params: { projectId: number }) => {
  return POSTENCODED('/platform/light/loop/cancelLightControl', params)
}
