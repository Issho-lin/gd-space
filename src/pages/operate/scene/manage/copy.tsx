import { useApi, useLocation } from '@/hooks'
import { useEffect, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import type { Query } from '../create'
import CreateScene from '../create'
import type { ConditionTemplate } from '../detail/model/context'

const CopyFromTemplate: React.FC = () => {
  const navigate = useNavigate()
  const { query } = useLocation<Query>()
  // 场景模板api
  const { useSceneTemplateApi, useSceneApi } = useApi('Scene')
  const { getSceneTempDetail, sceneTempDetail } = useSceneTemplateApi()
  useEffect(() => {
    if (!query.tempId) {
      return
    }
    getSceneTempDetail({
      tempId: +query.tempId,
    })
  }, [getSceneTempDetail, query.tempId])

  const defaultData = useMemo(() => {
    if (!sceneTempDetail) {
      return
    }
    return {
      sceneName: '',
      sceneDesc: sceneTempDetail.sceneDesc,
      triggerProductList:
        sceneTempDetail.triggerProductList?.map((item) => ({
          ...item,
        })) ?? [],
      triggerTimeList: sceneTempDetail.triggerTimeList ?? [],
      limitProductList:
        sceneTempDetail.limitProductList?.map((item) => ({
          ...item,
        })) ?? [],
      limitTimeList: sceneTempDetail.limitTimeList ?? [],
      activeProductList:
        sceneTempDetail.activeProductList?.map((item) => ({
          ...item,
        })) ?? [],
      workOrderList: sceneTempDetail.workOrderList ?? [],
      messageList: sceneTempDetail.messageList ?? [],
      reservePlanList: sceneTempDetail.reservePlanList ?? [],
    }
  }, [sceneTempDetail])
  //   产品配置条件模板
  const conditionTemplate: ConditionTemplate = useMemo(() => {
    const triggerProductList = {},
      limitProductList = {},
      activeProductList = {}
    sceneTempDetail?.triggerProductList?.forEach((item) => {
      triggerProductList[item.productId] = {
        attributeList: item.attributeList ?? [],
        eventsList: item.eventsList ?? [],
      }
    })
    sceneTempDetail?.limitProductList?.forEach((item) => {
      limitProductList[item.productId] = {
        attributeList: item.limitAttributeList ?? [],
        eventsList: item.limitEventsList ?? [],
      }
    })
    sceneTempDetail?.activeProductList?.forEach((item) => {
      activeProductList[item.productId] = {
        attributeList: item.attributeList ?? [],
        serviceList: item.serviceList ?? [],
      }
    })
    return {
      triggerProductList,
      limitProductList,
      activeProductList,
    }
  }, [
    sceneTempDetail?.activeProductList,
    sceneTempDetail?.limitProductList,
    sceneTempDetail?.triggerProductList,
  ])

  useEffect(() => {
    console.log(conditionTemplate)
  }, [conditionTemplate])
  //   场景管理api
  const { dispatchAddScene } = useSceneApi()
  // 提交
  const onSubmit = (value: any) => {
    dispatchAddScene.run(
      {
        ...value,
        projectId: +value.projectId,
      },
      () => {
        navigate('/community/sceneManage')
      },
    )
  }

  if (!sceneTempDetail) {
    return null
  }
  return (
    <CreateScene
      mode="scene"
      onSubmit={onSubmit}
      defaultData={defaultData as any}
      conditionTemplate={conditionTemplate}
    />
  )
}
export default CopyFromTemplate
