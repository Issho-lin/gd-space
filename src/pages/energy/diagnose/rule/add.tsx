/*
 * @Author: linqibin
 * @Date: 2023-04-19 14:42:17
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-15 17:29:52
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi } from '@hooks'
import CreateScene from './create'
import { useNavigate } from 'react-router-dom'

export default function () {
  const navigate = useNavigate()
  const { useEnergySceneApi } = useApi('EnergyException')
  const { addEnergyScene, addLoading } = useEnergySceneApi()
  const onSubmit = (params: any) => {
    addEnergyScene(params, () => {
      navigate(-1)
    })
  }
  return <CreateScene onSubmit={onSubmit} confirmLoading={addLoading} />
}
