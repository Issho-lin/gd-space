/*
 * @Author: linqibin
 * @Date: 2023-04-19 14:42:17
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-15 17:29:52
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useApi } from '@/hooks'
// import { history } from 'umi'
import CreateScene from '../create'
import { useNavigate } from 'react-router-dom'

export default function () {
  const navigate = useNavigate()
  // api
  const { useSceneApi } = useApi('Scene')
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
  return <CreateScene mode="scene" onSubmit={onSubmit} confirmLoading={dispatchAddScene.loading}/>
}
