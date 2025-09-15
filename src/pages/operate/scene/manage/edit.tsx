/*
 * @Author: linqibin
 * @Date: 2023-04-26 10:10:25
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 17:01:45
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi, useLocation } from '@/hooks'
import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Query } from '../create'
import CreateScene from '../create'
import { generateConditionTags } from '../create/model/generate'
import { getUUID } from '@/utils/tool'

export default function () {
  const navigate = useNavigate()
  const { query } = useLocation<Query>()
  // api
  const { useSceneApi } = useApi('Scene')
  const { sceneDetail, getSceneDetail, dispatchUpdateScene } = useSceneApi()

  useEffect(() => {
    if (!query.id) {
      return
    }
    getSceneDetail({ sceneId: +query.id })
  }, [getSceneDetail, query.id])
  // 提交
  const onSubmit = (value: any) => {
    if (!query.id) {
      return
    }
    dispatchUpdateScene.run(
      {
        id: +query.id,
        projectId: +value.projectId,
        ...value,
      },
      () => {
        navigate('/community/sceneManage')
      },
    )
  }
  const defaultData = useMemo(() => {
    if (!sceneDetail) {
      return
    }
    const uuid = getUUID()
    return {
      sceneName: sceneDetail.sceneName,
      sceneDesc: sceneDetail.sceneDesc,
      triggerProductList:
        sceneDetail.triggerProductList?.map((item) => ({
          ...item,
          // @ts-ignore
          statusTrigger: item.statusTrigger
            ? // @ts-ignore
              [{ statusTrigger: item.statusTrigger, id: uuid }]
            : [],
          conditionTags: [
            ...(item.attributeList?.map((attr) =>
              generateConditionTags('attributeList', attr, attr.id ?? ''),
            ) ?? []),
            ...(item.eventsList?.map((evt) =>
              generateConditionTags('eventsList', evt, evt.id ?? ''),
            ) ?? []),
            // @ts-ignore
            ...((item.statusTrigger ? [{ statusTrigger: item.statusTrigger, id: uuid }] : []).map(
              (stat) => generateConditionTags('statusTrigger', stat, uuid),
            ) ?? []),
          ].flat(),
        })) ?? [],
      triggerTimeList: sceneDetail.triggerTimeList ?? [],
      limitProductList:
        sceneDetail.limitProductList?.map((item) => ({
          ...item,
          conditionTags: [
            ...(item.attributeList?.map((attr) =>
              generateConditionTags('attributeList', attr, attr.id ?? ''),
            ) ?? []),
            ...(item.eventsList?.map((evt) =>
              generateConditionTags('eventsList', evt, evt.id ?? ''),
            ) ?? []),
          ].flat(),
        })) ?? [],
      limitTimeList: sceneDetail.limitTimeList ?? [],
      activeProductList:
        sceneDetail.activeProductList?.map((item) => ({
          ...item,
          conditionTags: [
            ...(item.attributeList?.map((attr) =>
              generateConditionTags('attributeList', attr, attr.id ?? ''),
            ) ?? []),
            ...(item.serviceList?.map((evt) =>
              generateConditionTags('serviceList', evt, evt.id ?? ''),
            ) ?? []),
          ].flat(),
        })) ?? [],
      workOrderList: sceneDetail.workOrderList ?? [],
      messageList: sceneDetail.messageList ?? [],
      reservePlanList: sceneDetail.reservePlanList ?? [],
    }
  }, [sceneDetail])

  useEffect(() => {
    console.log(defaultData)
  }, [defaultData])

  if (!sceneDetail) {
    return null
  }
  return (
    <CreateScene
      mode="scene"
      onSubmit={onSubmit}
      defaultData={defaultData as any}
      confirmLoading={dispatchUpdateScene.loading}
    />
  )
}
