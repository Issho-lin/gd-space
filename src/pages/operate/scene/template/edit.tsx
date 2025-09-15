/*
 * @Author: linqibin
 * @Date: 2023-04-26 15:29:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 17:29:59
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
  const { useSceneTemplateApi } = useApi('Scene')
  const { sceneTempDetail, getSceneTempDetail, dispatchUpdateSceneTemplate } = useSceneTemplateApi()

  useEffect(() => {
    if (!query.id) {
      return
    }
    getSceneTempDetail({ tempId: +query.id })
  }, [getSceneTempDetail, query.id])
  // 提交
  const onSubmit = (value: any) => {
    if (!query.id) {
      return
    }
    dispatchUpdateSceneTemplate.run(
      {
        ...value,
        id: +query.id,
        limitProductList: value.limitProductList.map((item: any) => ({
          productCode: item.productCode,
          productName: item.productName,
          productId: item.productId,
          limitEventsList: item.eventsList,
          limitAttributeList: item.attributeList,
        })),
      },
      () => {
        navigate('/community/sceneTemplateManage')
      },
    )
  }
  const defaultData = useMemo(() => {
    if (!sceneTempDetail) {
      return
    }
    const uuid = getUUID()
    return {
      tempName: sceneTempDetail.tempName,
      sceneDesc: sceneTempDetail.sceneDesc,
      triggerProductList:
        sceneTempDetail.triggerProductList?.map((item) => ({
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
      triggerTimeList: sceneTempDetail.triggerTimeList ?? [],
      limitProductList:
        sceneTempDetail.limitProductList?.map((item) => ({
          ...item,
          conditionTags: [
            ...(item.limitAttributeList?.map((attr) =>
              generateConditionTags('attributeList', attr, attr.id ?? ''),
            ) ?? []),
            ...(item.limitEventsList?.map((evt) =>
              generateConditionTags('eventsList', evt, evt.id ?? ''),
            ) ?? []),
          ].flat(),
        })) ?? [],
      limitTimeList: sceneTempDetail.limitTimeList ?? [],
      activeProductList:
        sceneTempDetail.activeProductList?.map((item) => ({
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
      workOrderList: sceneTempDetail.workOrderList ?? [],
      messageList: sceneTempDetail.messageList ?? [],
      reservePlanList: sceneTempDetail.reservePlanList ?? [],
    }
  }, [sceneTempDetail])

  useEffect(() => {
    console.log(defaultData)
  }, [defaultData])

  if (!sceneTempDetail) {
    return null
  }
  return (
    <CreateScene
      mode="template"
      onSubmit={onSubmit}
      defaultData={defaultData as any}
      confirmLoading={dispatchUpdateSceneTemplate.loading}
    />
  )
}
