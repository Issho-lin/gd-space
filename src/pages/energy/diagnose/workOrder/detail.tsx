/*
 * @Author: linqibin
 * @Date: 2024-07-05 17:01:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-18 15:35:31
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/withCard'
import { Back, Button, Descriptions, Modal, SubTitle } from '@components'
import styles from './detail.module.less'
import { exceptionsInfoColumns, workOrderDetailColumns, workOrderHandleColumns } from './const'
import { useApi, useLocation } from '@hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { BUSINESS_CODE_ENUM } from '@/pages/facility/workOrder/common/const'
import WorkOrderTimeLine from '@/pages/facility/workOrder/repair/detail/timeLine'
import HandleOrder from '@/pages/facility/workOrder/alarm/detail/handleOrder'
import ForwardOrder from '@/pages/facility/workOrder/alarm/detail/forwardOrder'

const WorkOrderDetail: React.FC = () => {
  const { useEnergyWorkOrderApi } = useApi('EnergyException')
  const { getEnergyExceptionWorkOrderDetail, workOrderDetail } = useEnergyWorkOrderApi()
  const {
    WorkOrderPool: { useWorkOrderTrack },
    WorkOrderProcess: { useCompleteTask },
  } = useApi('Facility')

  const { getWorkOrderTrack, workOrderTrack, currentHandler } = useWorkOrderTrack()

  const { query } = useLocation()

  const getDetail = useCallback(() => {
    if (!query.id || !query.typeCode) return
    getEnergyExceptionWorkOrderDetail({
      id: +query.id,
      typeCode: query.typeCode,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.id, query.typeCode])

  useEffect(() => {
    getDetail()
  }, [getDetail])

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
    handleAttachmentList?: string[]
    onSuccess?: () => void
  }) => {
    if (!workOrderDetail?.workFlowBusiness) return
    const { procInstId, taskId, businessCode, businessName } = workOrderDetail.workFlowBusiness
    const {
      approveType,
      nextTaskUserList = [],
      handleDesc = '',
      operate,
      onSuccess,
      turnAssignee,
      turnAssigneeName,
      handleAttachmentList,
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
        handleAttachmentList: handleAttachmentList?.map((item) => ({
          fileName: item,
          filePath: item,
        })),
      },
      () => {
        getDetail()
        getTrack()
        onSuccess?.()
      },
    )
  }

  const businessCode = useMemo(() => {
    return workOrderDetail?.workFlowBusiness?.businessCode
  }, [workOrderDetail])

  const taskHandler = useMemo(() => {
    return workOrderDetail?.workFlowBusiness?.taskHandler
  }, [workOrderDetail])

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
      handleAttachmentList: value.handleAttachmentList,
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
    <Main
      content={<div className={styles.content} />}
      className={styles['energy-work-order-detail']}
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
          <SubTitle style={{ fontSize: 14, margin: '30px 0 20px' }}>工单详情</SubTitle>
          <Descriptions>
            {workOrderDetailColumns.map((item) => (
              <Descriptions.Item key={item.key} label={item.label} span={item.span ?? 12}>
                {(item.render
                  ? item.render(workOrderDetail?.[item.key])
                  : workOrderDetail?.[item.key]) ?? '--'}
              </Descriptions.Item>
            ))}
          </Descriptions>
          <SubTitle style={{ fontSize: 14, margin: '30px 0 20px' }}>异常信息</SubTitle>
          <Descriptions>
            {exceptionsInfoColumns.map((item) => (
              <Descriptions.Item key={item.key} label={item.label} span={12}>
                {workOrderDetail?.[item.key] ?? '--'}
              </Descriptions.Item>
            ))}
          </Descriptions>
          <SubTitle style={{ fontSize: 14, margin: '30px 0 20px' }}>工单处理</SubTitle>
          <Descriptions>
            {workOrderHandleColumns.map((item) => (
              <Descriptions.Item key={item.key} label={item.label} span={24}>
                {(item.render
                  ? item.render(workOrderDetail?.handleDetailList?.[0]?.[item.key])
                  : workOrderDetail?.handleDetailList?.[0]?.[item.key]) ?? '--'}
              </Descriptions.Item>
            ))}
          </Descriptions>
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.tool}>工单轨迹</div>
        <WorkOrderTimeLine
          data={workOrderTrack}
          current={currentHandler}
          imagePath={workOrderDetail?.imagePath}
        />
      </div>
      <HandleOrder
        visible={showHandleOrder}
        onCancel={() => setShowHandleOrder(false)}
        onOk={onSubmitHandle}
        confirmLoading={dispatchCompleteTask.loading}
        withFileUpload={true}
        imagePath={workOrderDetail?.imagePath}
      />
      <ForwardOrder
        visible={showForwardOrder}
        onCancel={() => setShowForwardOrder(false)}
        onOk={onSubmitForward}
        procInstId={workOrderDetail?.workFlowBusiness?.procInstId}
        taskId={workOrderDetail?.workFlowBusiness?.taskId}
        confirmLoading={dispatchCompleteTask.loading}
      />
      {contextHolder}
    </Main>
  )
}
export default WorkOrderDetail
