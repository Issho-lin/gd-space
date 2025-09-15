/*
 * @Author: linqibin
 * @Date: 2023-04-26 14:35:43
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 16:26:19
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi, useLocation } from '@/hooks'
import { useEffect, useMemo } from 'react'
import type { Query } from '../detail'
import SceneDetail from '../detail'
import { generateConditionTags } from '../create/model/generate'
import { getUUID } from '@/utils/tool'
import { Loading } from '@components'

export default function () {
  const { query } = useLocation<Query>()
  // api
  const { useSceneApi } = useApi('Scene')
  const { sceneDetail, getSceneDetail, detailLoading } = useSceneApi()

  useEffect(() => {
    if (!query.id) {
      return
    }
    getSceneDetail({ sceneId: +query.id })
  }, [getSceneDetail, query.id])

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
    <>
      <SceneDetail mode="scene" defaultData={defaultData as any} />
      <Loading show={detailLoading} />
    </>
  )
}
