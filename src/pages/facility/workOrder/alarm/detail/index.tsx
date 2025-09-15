/*
 * @Author: linqibin
 * @Date: 2023-06-14 18:04:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 17:31:13
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Back, Button, Modal } from '@/components'
import Layout from '@/layouts/withCard'
import { useCallback, useEffect, useMemo, useState } from 'react'
import WorkOrderTimeLine from '../../repair/detail/timeLine'
import BaseInfo from './baseInfo'
import HandleOrder from './handleOrder'
import ForwardOrder from './forwardOrder'
import styles from './index.module.less'
import { useApi, useLocation } from '@/hooks'
import { BUSINESS_CODE_ENUM } from '../../common/const'

const ApprovalDetail: React.FC = () => {
  const { query } = useLocation()

  const {
    WorkOrderAlarm: { useAlarmOrderApi },
    WorkOrderPool: { useWorkOrderTrack },
    WorkOrderProcess: { useCompleteTask },
  } = useApi('Facility')

  const { getAlarmOrderDetail, alarmOrderDetail } = useAlarmOrderApi()

  const getDetail = useCallback(() => {
    if (!query.id || !query.typeCode) return
    getAlarmOrderDetail({
      id: +query.id,
      typeCode: query.typeCode,
    })
  }, [getAlarmOrderDetail, query.id, query.typeCode])

  useEffect(() => {
    getDetail()
  }, [getDetail])

  const { getWorkOrderTrack, workOrderTrack, currentHandler } = useWorkOrderTrack()

  const getTrack = useCallback(() => {
    if (!query.id) return
    getWorkOrderTrack({
      id: query.id,
    })
  }, [getWorkOrderTrack, query.id])

  useEffect(() => {
    getTrack()
  }, [getTrack])

  const { dispatchCompleteTask } = useCompleteTask()

  /** 扭转流程节点 */
  const completeTask = async (config: {
    approveType: number
    operate: string
    handleDesc?: string
    nextTaskUserList?: any[]
    turnAssignee?: string
    turnAssigneeName?: string
    onSuccess?: () => void
  }) => {
    if (!alarmOrderDetail?.workFlowBusiness) return
    const { procInstId, taskId, businessCode, businessName } = alarmOrderDetail.workFlowBusiness
    const {
      approveType,
      nextTaskUserList = [],
      handleDesc = '',
      operate,
      onSuccess,
      turnAssignee,
      turnAssigneeName,
    } = config
    return await dispatchCompleteTask.runAsync(
      {
        procInstId,
        taskId,
        approveType,
        businessId: +query.id,
        nextTaskUserList,
        handleDesc,
        operate,
        businessCode,
        businessName,
        turnAssignee,
        turnAssigneeName,
      },
      () => {
        getDetail()
        getTrack()
        onSuccess?.()
      },
    )
  }

  const businessCode = useMemo(() => {
    return alarmOrderDetail?.workFlowBusiness?.businessCode
  }, [alarmOrderDetail])

  const taskHandler = useMemo(() => {
    return alarmOrderDetail?.workFlowBusiness?.taskHandler
  }, [alarmOrderDetail])

  const [showHandleOrder, setShowHandleOrder] = useState(false)
  const [showForwardOrder, setShowForwardOrder] = useState(false)

  const [modal, contextHolder] = Modal.useModal()

  /** 主管审核-通过 */
  const onPass = () => {
    modal.confirm({
      title: '您确定需要通过吗',
      centered: true,
      onOk: async () => {
        return await completeTask({
          approveType: 1,
          operate: '主管审核',
        })
      },
    })
  }
  /** 主管审核-驳回 */
  const onReject = () => {
    modal.confirm({
      title: '您确定需要驳回吗',
      centered: true,
      onOk: async () => {
        return await completeTask({
          approveType: 4,
          operate: '驳回',
        })
      },
    })
  }

  /** 处理 */
  const onSubmitHandle = (value: any) => {
    completeTask({
      approveType: 1,
      operate: '处理',
      handleDesc: value.handleDesc,
      onSuccess: () => {
        setShowHandleOrder(false)
      },
    })
  }

  /** 转交 */
  const onSubmitForward = (value: any) => {
    completeTask({
      approveType: 0,
      operate: '转交',
      nextTaskUserList: [],
      turnAssignee: `${value.userId}`,
      turnAssigneeName: value.userName,
      onSuccess: () => {
        setShowForwardOrder(false)
      },
    })
  }

  return (
    <Layout
      content={<div className={styles.content} />}
      className={styles['asset-approval-detail']}
    >
      <div className={styles.left}>
        <div className={styles.tool}>
          <Back dir="rtl" text="工单详情" />
          <Button.Group>
            {businessCode === BUSINESS_CODE_ENUM.GD_CLZ && (
              <>
                {/* 待处理 */}
                <Button disabled={!taskHandler} onClick={() => setShowHandleOrder(true)}>
                  处理
                </Button>
                <Button disabled={!taskHandler} onClick={() => setShowForwardOrder(true)}>
                  转交
                </Button>
              </>
            )}
            {businessCode === BUSINESS_CODE_ENUM.GD_ZGCL && (
              <>
                {/* 主管审核 */}
                <Button disabled={!taskHandler} onClick={onPass}>
                  通过
                </Button>
                <Button disabled={!taskHandler} onClick={onReject}>
                  驳回
                </Button>
              </>
            )}
          </Button.Group>
        </div>
        <div className={styles['detail-list']}>
          <BaseInfo data={alarmOrderDetail} />
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.tool}>工单轨迹</div>
        <WorkOrderTimeLine data={workOrderTrack} current={currentHandler} />
      </div>
      <HandleOrder
        visible={showHandleOrder}
        onCancel={() => setShowHandleOrder(false)}
        onOk={onSubmitHandle}
        confirmLoading={dispatchCompleteTask.loading}
      />
      <ForwardOrder
        visible={showForwardOrder}
        onCancel={() => setShowForwardOrder(false)}
        onOk={onSubmitForward}
        procInstId={alarmOrderDetail?.workFlowBusiness?.procInstId}
        taskId={alarmOrderDetail?.workFlowBusiness?.taskId}
        confirmLoading={dispatchCompleteTask.loading}
      />
      {contextHolder}
    </Layout>
  )
}
export default ApprovalDetail
