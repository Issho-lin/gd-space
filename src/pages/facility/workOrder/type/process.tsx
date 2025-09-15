/*
 * @Author: linqibin
 * @Date: 2023-07-06 09:44:38
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-21 15:39:44
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, SubTitle } from '@/components'
import Layout from '@/layouts/withCard'
import FlowDesign from './FlowDesign'
import { useNavigate } from 'react-router-dom'
import styles from './process.module.less'
import { useEffect } from 'react'
import { getUUID } from '@/utils/tool'
import { BUSINESS_CODE_ENUM, WORK_ORDER_TYPE } from '../common/const'
import { generateActConfigList } from './FlowDesign/FlowNode/utils'
import { createElement } from './FlowDesign/createElement'
import { useApi, useLocation } from '@/hooks'
import { isJSON } from '@/utils/tool'
import { ActId_Prefix } from './FlowDesign/Config/const'
import { message } from 'antd'
import { useFlowDesignStore } from '@store/flowDesign'

const Process: React.FC = () => {
  const { setNodeData, nodeData } = useFlowDesignStore()
  const navigate = useNavigate()

  const {
    WorkOrderProcess: { useFlowConfigApi },
  } = useApi('Facility')
  const { getFlowConfig, saveFlowConfig, flowConfigData } = useFlowConfigApi()

  // const { typeCode } = useParams<{ typeCode: string }>()
  const {
    query: { typeCode, projectId },
  } = useLocation<{ typeCode: string; projectId: number }>()

  useEffect(() => {
    if (!typeCode || !projectId) {
      return
    }
    getFlowConfig({
      procDefKey: typeCode,
      projectId: +projectId,
    })
  }, [getFlowConfig, projectId, typeCode])

  useEffect(() => {
    if (flowConfigData?.bpmnJson) {
      return
    }
    console.log(ActId_Prefix)
    const id_0 = getUUID(23)
    const id_1 = getUUID(23)
    const id_2 = getUUID(23)
    const id_3 = getUUID(23)
    if (typeCode === WORK_ORDER_TYPE.REPAIR_ORDER) {
      // 维修工单
      setNodeData({
        id: ActId_Prefix + id_0,
        name: '创建工单',
        type: '0',
        addable: false,
        configId: '1',
        actConfig: {
          orderType: typeCode,
          businessCode: BUSINESS_CODE_ENUM.GD_CJGD,
          businessName: '创建工单',
        },
        sequenceFlow: `Flow_${id_0}`,
        childNode: {
          id: ActId_Prefix + id_1,
          pid: ActId_Prefix + id_0,
          name: '待接单',
          type: '3',
          addable: false,
          configId: '2',
          actConfig: {
            orderType: typeCode,
            businessCode: BUSINESS_CODE_ENUM.GD_DJD,
            businessName: '待接单',
          },
          sequenceFlow: `Flow_${id_1}`,
          childNode: {
            id: ActId_Prefix + id_2,
            pid: ActId_Prefix + id_1,
            name: '维修处理',
            type: '1',
            addable: false,
            configId: '4',
            actConfig: {
              orderType: typeCode,
              businessCode: BUSINESS_CODE_ENUM.GD_WXCL,
              businessName: '维修处理',
            },
            sequenceFlow: `Flow_${id_2}`,
            childNode: {
              id: ActId_Prefix + id_3,
              pid: ActId_Prefix + id_2,
              name: '主管处理',
              type: '4',
              addable: false,
              childNode: null,
              configId: '6',
              actConfig: {
                orderType: typeCode,
                businessCode: BUSINESS_CODE_ENUM.GD_ZGCL,
                businessName: '主管处理',
              },
              sequenceFlow: `Flow_${id_3}`,
            },
          },
        },
      })
    } else if (typeCode === WORK_ORDER_TYPE.ALARM_ORDER) {
      // 告警工单
      setNodeData({
        id: id_0,
        name: '创建工单',
        type: '0',
        addable: false,
        configId: '1',
        actConfig: {
          orderType: typeCode,
          businessCode: BUSINESS_CODE_ENUM.GD_CJGD,
          businessName: '创建工单',
        },
        sequenceFlow: `Flow_${id_0}`,
        childNode: {
          id: ActId_Prefix + id_1,
          pid: ActId_Prefix + id_0,
          name: '处理',
          type: '1',
          addable: false,
          configId: '7',
          actConfig: {
            orderType: typeCode,
            businessCode: BUSINESS_CODE_ENUM.GD_CLZ,
            businessName: '待处理',
          },
          sequenceFlow: `Flow_${id_1}`,
          childNode: {
            id: ActId_Prefix + id_2,
            pid: ActId_Prefix + id_1,
            name: '主管处理',
            type: '1',
            addable: false,
            childNode: null,
            configId: '8',
            actConfig: {
              orderType: typeCode,
              businessCode: BUSINESS_CODE_ENUM.GD_ZGCL,
              businessName: '主管处理',
            },
            sequenceFlow: `Flow_${id_2}`,
          },
        },
      })
    } else if (typeCode === WORK_ORDER_TYPE.ENERGY_ORDER) {
      setNodeData({
        id: id_0,
        name: '创建工单',
        type: '0',
        addable: false,
        configId: '1',
        actConfig: {
          orderType: typeCode,
          businessCode: BUSINESS_CODE_ENUM.GD_CJGD,
          businessName: '创建工单',
        },
        sequenceFlow: `Flow_${id_0}`,
        childNode: {
          id: ActId_Prefix + id_1,
          pid: ActId_Prefix + id_0,
          name: '处理',
          type: '1',
          addable: false,
          configId: '7',
          actConfig: {
            orderType: typeCode,
            businessCode: BUSINESS_CODE_ENUM.GD_CLZ,
            businessName: '待处理',
          },
          sequenceFlow: `Flow_${id_1}`,
          childNode: {
            id: ActId_Prefix + id_2,
            pid: ActId_Prefix + id_1,
            name: '主管处理',
            type: '1',
            addable: false,
            childNode: null,
            configId: '8',
            actConfig: {
              orderType: typeCode,
              businessCode: BUSINESS_CODE_ENUM.GD_ZGCL,
              businessName: '主管处理',
            },
            sequenceFlow: `Flow_${id_2}`,
          },
        },
      })
    }
  }, [typeCode, setNodeData, flowConfigData?.bpmnJson])

  useEffect(() => {
    if (!flowConfigData?.bpmnJson) {
      return
    }
    if (isJSON(flowConfigData.bpmnJson)) {
      setNodeData(JSON.parse(flowConfigData.bpmnJson))
    }
  }, [flowConfigData?.bpmnJson, setNodeData])

  const onSubmit = () => {
    console.log(nodeData)
    const actConfigList = generateActConfigList(nodeData, [])
    if (
      (typeCode === WORK_ORDER_TYPE.REPAIR_ORDER && actConfigList.length < 4) ||
      (typeCode === WORK_ORDER_TYPE.ALARM_ORDER && actConfigList.length < 3) ||
      (typeCode === WORK_ORDER_TYPE.ENERGY_ORDER && actConfigList.length < 3)
    ) {
      message.info('请完善流程节点配置')
      return
    }
    const bpmnJson = JSON.stringify(nodeData)
    const bpmnXML = createElement(nodeData, {
      id: typeCode,
      name:
        typeCode === WORK_ORDER_TYPE.REPAIR_ORDER
          ? '维修工单'
          : typeCode === WORK_ORDER_TYPE.ALARM_ORDER
          ? '告警工单'
          : '能源异常工单',
      startId: `Event_${getUUID(23)}`,
      endId: `Event_${getUUID(23)}`,
    })
    console.log(bpmnXML)
    console.log(actConfigList, bpmnJson)

    if (!projectId || !typeCode) {
      return
    }

    saveFlowConfig.run(
      {
        id: 0,
        projectId: +projectId,
        procDefKey: typeCode,
        procDefName:
          typeCode === WORK_ORDER_TYPE.REPAIR_ORDER
            ? '维修工单'
            : typeCode === WORK_ORDER_TYPE.ALARM_ORDER
            ? '告警工单'
            : '能源异常工单',
        bpmnXML,
        bpmnJson,
        actConfigList,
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
          <SubTitle>流程设计</SubTitle>
          <ButtonSeries>
            <Button onClick={() => navigate(-1)}>取消</Button>
            <Button type="primary" onClick={onSubmit} loading={saveFlowConfig.loading}>
              发布
            </Button>
          </ButtonSeries>
        </div>
      }
      mainClassName={styles.main}
    >
      <FlowDesign />
    </Layout>
  )
}
export default Process
