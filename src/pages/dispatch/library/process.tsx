/*
 * @Author: linqibin
 * @Date: 2023-07-06 09:44:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 11:13:20
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, SubTitle } from '@/components'
import Layout from '@/layouts/withCard'
import FlowDesign from '@/pages/facility/workOrder/type/FlowDesign'
import { useNavigate, useParams } from 'react-router-dom'
import styles from './process.module.less'
import { useEffect } from 'react'
// import { BUSINESS_CODE_ENUM, WORK_ORDER_TYPE } from '../common/const'
import { generateActConfigList } from '@/pages/facility/workOrder/type/FlowDesign/FlowNode/utils'
import { createTaskNameList } from '@/pages/facility/workOrder/type/FlowDesign/createElement'
import { useApi } from '@/hooks'
import { ActId_Prefix } from '@/pages/facility/workOrder/type/FlowDesign/Config/const'
import { useFlowDesignStore } from '@store/flowDesign'
import { arrayToNodeData, drawFlowchart, defaultNodeList, typeCode } from './const'
import { dataUrlToFile } from '@/utils/file'
import { Common } from '@api'
import { message } from 'antd'

const Process: React.FC = () => {
  const { setNodeData, nodeData } = useFlowDesignStore()
  const navigate = useNavigate()

  const {
    DispatchLibrary: { useLibFlowApi },
  } = useApi('Dispatch')
  const { getLibFlow, libFlow, addLibFlow, loading } = useLibFlowApi()

  const { useDispatchUploadFileApi } = useApi('Common')
  const { dispatchUploadFile } = useDispatchUploadFileApi()

  const { id: libId } = useParams<{ id: string }>()

  useEffect(() => {
    if (!libId) {
      return
    }
    getLibFlow({ libId: +libId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [libId])

  useEffect(() => {
    if (libFlow?.length) {
      return
    }
    console.log(ActId_Prefix)

    const defaultNodeData = arrayToNodeData(defaultNodeList)
    if (defaultNodeData) {
      setNodeData(defaultNodeData)
    }
  }, [libFlow?.length, setNodeData])

  useEffect(() => {
    if (!libFlow?.length) {
      return
    }
    const data = arrayToNodeData(libFlow as any)
    console.log(data)
    if (data) {
      setNodeData(data)
    }
  }, [libFlow, setNodeData])

  const [msgApi, msgCtxHolder] = message.useMessage()

  const onSubmit = async () => {
    if (!libId) {
      return
    }
    const actConfigList = generateActConfigList(nodeData, [])

    console.log(actConfigList)

    const taskNameList = createTaskNameList(nodeData)

    if (actConfigList.length < taskNameList.length) {
      msgApi.info('请完善流程节点配置')
      return
    }

    const linkNodeList = actConfigList
      .filter((item) => item.openStatus !== 0)
      .map((item) => item.actName)

    const canvas = drawFlowchart(linkNodeList)

    const dataUrl = canvas.toDataURL('image/png')
    const file = dataUrlToFile(dataUrl, '预案库流程封面图_' + libId + '_' + typeCode + '.png')

    const libImage = await dispatchUploadFile(
      { file, bucketId: 1 },
      { __NO_SURVEY__: true, loading: false },
      Common.uploadUrl,
    )

    if (!libImage) {
      return
    }

    let parentCode = ''

    const libFlowList: any = []

    actConfigList.forEach((item) => {
      const flowCode = item.actId.replace(ActId_Prefix, '')
      libFlowList.push({
        flowName: item.actName,
        flowCode,
        typeCode,
        parentCode,
        openStatus: item.openStatus !== 0 ? 1 : 0,
      })
      parentCode = flowCode
    })

    addLibFlow(
      {
        libId: +libId,
        libImage,
        libFlowList,
      },
      () => {
        navigate(-1)
      },
    )
  }

  return (
    <Layout
      noGap
      card={
        <div className={styles.tool}>
          <SubTitle>流程配置</SubTitle>
          <ButtonSeries>
            <Button onClick={() => navigate(-1)}>取消</Button>
            <Button type="primary" onClick={onSubmit} loading={loading}>
              发布
            </Button>
          </ButtonSeries>
        </div>
      }
      mainClassName={styles.main}
    >
      <FlowDesign />
      {msgCtxHolder}
    </Layout>
  )
}
export default Process
