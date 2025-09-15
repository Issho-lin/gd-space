/*
 * @Author: linqibin
 * @Date: 2023-04-19 14:42:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 17:28:35
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi } from '@/hooks'
import { useNavigate } from 'react-router-dom'
import CreateScene from '../create'

export default function () {
  const navigate = useNavigate()
  // api
  const { useSceneTemplateApi } = useApi('Scene')
  const { dispatchAddSceneTemplate } = useSceneTemplateApi()
  const onSubmit = (value: any) => {
    dispatchAddSceneTemplate.run(
      {
        ...value,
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
  return <CreateScene mode="template" onSubmit={onSubmit} confirmLoading={dispatchAddSceneTemplate.loading}/>
}
