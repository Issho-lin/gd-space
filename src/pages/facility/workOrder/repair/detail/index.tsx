/*
 * @Author: linqibin
 * @Date: 2023-06-14 18:04:19
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-05 11:46:40
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Back, Button, Modal } from '@/components'
import Layout from '@/layouts/withCard'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Tabs } from 'antd'
import WorkOrderTimeLine from './timeLine'
import BaseInfo from './baseInfo'
// import ChargeList from './chargeList'
import PickMaterialRecord from './pickMaterialRecord'
import SendOrder from './sendOrder'
import ReceieveOrder from './receiveOrder'
import RepairHandle from './repairHandle'
import PickMaterial from './pickMaterial'
import styles from './index.module.less'
import { useApi, useLocation } from '@/hooks'
import { BUSINESS_CODE_ENUM } from '../../common/const'
import ForwardOrder from '../../alarm/detail/forwardOrder'

const ApprovalDetail: React.FC = () => {
  const { query } = useLocation()

  const {
    WorkOrderRepair: { useRepairMaterialsApi, useRepairOrderDetail, useRepairOrderHandle },
    WorkOrderPool: { useWorkOrderTrack },
    WorkOrderProcess: { useCompleteTask },
  } = useApi('Facility')
  const { getPickUpMaterialsRecord, pickUpMaterialsRecord, dispatchPickUpMaterials } =
    useRepairMaterialsApi()

  const { getRepairOrderDetail, repairOrderDetail } = useRepairOrderDetail()

  const { dispatchRepairOrderHandle, dispatchContactCustomer } = useRepairOrderHandle()

  const { getWorkOrderTrack, workOrderTrack, currentHandler } = useWorkOrderTrack()

  const { dispatchCompleteTask } = useCompleteTask()

  useEffect(() => {
    if (!query.id) return
    getPickUpMaterialsRecord({
      id: query.id,
    })
  }, [getPickUpMaterialsRecord, query.id])

  const getTrack = useCallback(() => {
    if (!query.id) return
    getWorkOrderTrack({
      id: query.id,
    })
  }, [getWorkOrderTrack, query.id])

  const getDetail = useCallback(() => {
    if (!query.id) return
    getRepairOrderDetail({
      id: query.id,
    })
  }, [getRepairOrderDetail, query.id])

  useEffect(() => {
    getTrack()
  }, [getTrack])

  useEffect(() => {
    getDetail()
  }, [getDetail])

  const businessCode = useMemo(() => {
    return repairOrderDetail?.workFlowBusiness?.businessCode
  }, [repairOrderDetail])

  const taskHandler = useMemo(() => {
    return repairOrderDetail?.workFlowBusiness?.taskHandler
  }, [repairOrderDetail])

  const closed = useMemo(() => {
    return repairOrderDetail?.workFlowBusiness?.closed
  }, [repairOrderDetail])

  const [showSendOrder, setShowSendOrder] = useState(false)
  const [showReceieveOrder, setShowReceieveOrder] = useState(false)
  const [showRepairHandle, setShowRepairHandle] = useState(false)
  const [showPickMaterial, setShowPickMaterial] = useState(false)
  const [showForwardOrder, setShowForwardOrder] = useState(false)

  const [modal, contextHolder] = Modal.useModal()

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
    if (!repairOrderDetail?.workFlowBusiness) return
    const {
      procInstId,
      taskId,
      businessCode: code,
      businessName,
    } = repairOrderDetail.workFlowBusiness
    const {
      approveType,
      nextTaskUserList = [],
      handleDesc = '',
      operate,
      turnAssignee,
      turnAssigneeName,
      onSuccess,
    } = config
    return await dispatchCompleteTask.runAsync(
      {
        procInstId,
        taskId,
        approveType,
        businessId: +query.id,
        businessCode: code,
        businessName,
        nextTaskUserList,
        handleDesc,
        operate,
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

  /** 派单 */
  const onSendOrder = () => {
    if (repairOrderDetail?.workFlowBusiness?.choiceNextAssignee === 1) {
      setShowSendOrder(true)
    } else {
      modal.confirm({
        title: '您确定需要通过吗',
        centered: true,
        onOk: async () => {
          return await completeTask({
            approveType: 1,
            operate: '派单',
          })
        },
      })
    }
  }

  /** 选择人员派单提交 */
  const onSubmitSendOrder = (values: any) => {
    completeTask({
      approveType: 1,
      operate: '派单',
      nextTaskUserList: values?.map((item: any) => ({
        userId: item.userId,
        userName: item.userName,
        userType: 0,
      })),
      onSuccess: () => {
        setShowSendOrder(false)
      },
    })
  }
  /** 维修确认 */
  const onConfirmRepair = () => {
    modal.confirm({
      title: '您确定需要完成确认吗',
      centered: true,
      onOk: async () => {
        return await completeTask({
          approveType: 1,
          operate: '完成确认',
        })
      },
    })
  }
  /** 主管审核-通过 */
  const onPass = () => {
    modal.confirm({
      title: '您确定需要通过吗',
      centered: true,
      onOk: async () => {
        return await completeTask({
          approveType: 1,
          operate: '通过',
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
  /** 关闭工单 */
  const onCloseOrder = () => {
    modal.confirm({
      title: `是否确认关闭编号【${query.workCode}】工单？关闭后将无法恢复`,
      centered: true,
      onOk: async () => {
        return await completeTask({
          approveType: 5,
          operate: '关闭工单',
        })
      },
    })
  }

  /** 领料 */
  const onSubmitPickMaterial = (values: any) => {
    const { id, workCode } = query
    if (!id || !workCode || !values?.list?.length) {
      return
    }
    dispatchPickUpMaterials.run(
      {
        workOrderId: +id,
        workOrderNumber: workCode,
        projectId: values.projectId,
        storehouseId: values.storehouseId,
        materialsAddRequests: values.list.map((item: any) => ({
          applyQty: item.applyQty,
          materialId: item.materialId,
          materialCode: item.materialCode,
          materialName: item.materialName,
          unitOfMeas: `${item.unitOfMeas}`,
        })),
      },
      () => {
        setShowPickMaterial(false)
        getPickUpMaterialsRecord({
          id: query.id,
        })
      },
    )
  }

  /** 维修处理确认 */
  const onRepairHandleConfirm = (values: any) => {
    console.log(values)
    if (!query.id) {
      return
    }
    if (!repairOrderDetail?.workFlowBusiness) return
    const {
      procInstId,
      taskId,
      businessCode: code,
      businessName,
    } = repairOrderDetail.workFlowBusiness
    dispatchRepairOrderHandle.run(
      {
        id: +query.id,
        ...values,
        repairTypeList: values.repairTypeList?.map((item: any) => ({
          id: item.id,
          name: item.name,
        })),
        taskParam: {
          procInstId,
          taskId,
          approveType: 1,
          businessId: +query.id,
          businessCode: code,
          businessName,
          operate: '通过',
          handleDesc: values.handleDesc,
          nextTaskUserList: [],
        },
      },
      () => {
        setShowRepairHandle(false)
        getDetail()
        getTrack()
      },
    )
  }

  /** 接单-联系客户上门 */
  const onSubmitReceieveOrder = (value: any) => {
    console.log(value)
    if (!query.id) {
      return
    }
    if (!repairOrderDetail?.workFlowBusiness) return
    const {
      procInstId,
      taskId,
      businessCode: code,
      businessName,
    } = repairOrderDetail.workFlowBusiness
    dispatchContactCustomer.run(
      {
        id: +query.id,
        checkFlag: value.checkFlag,
        taskParam: {
          procInstId,
          taskId,
          approveType: 1,
          businessId: +query.id,
          businessCode: code,
          businessName,
          operate: '通过',
          handleDesc: value.handleDesc,
          nextTaskUserList: [],
        },
      },
      () => {
        setShowReceieveOrder(false)
        getDetail()
        getTrack()
      },
    )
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
            {businessCode === BUSINESS_CODE_ENUM.GD_DJD && (
              <>
                {/* 待接单 */}
                <Button onClick={onSendOrder} disabled={!taskHandler}>
                  派单
                </Button>
              </>
            )}
            {businessCode === BUSINESS_CODE_ENUM.GD_SMLX && (
              <>
                {/* 与客户联系上门 */}
                <Button onClick={() => setShowReceieveOrder(true)} disabled={!taskHandler}>
                  确定
                </Button>
              </>
            )}
            {businessCode === BUSINESS_CODE_ENUM.GD_WXCL && (
              <>
                {/* 维修处理 */}
                <Button onClick={() => setShowRepairHandle(true)} disabled={!taskHandler}>
                  通过
                </Button>
                <Button onClick={() => setShowPickMaterial(true)} disabled={!taskHandler}>
                  领料
                </Button>
              </>
            )}
            {businessCode === BUSINESS_CODE_ENUM.GD_WCQR && (
              <>
                {/* 维修确认 */}
                <Button onClick={onConfirmRepair} disabled={!taskHandler}>
                  完成确认
                </Button>
              </>
            )}
            {businessCode === BUSINESS_CODE_ENUM.GD_ZGCL && (
              <>
                {/* 主管处理 */}
                <Button onClick={onReject} disabled={!taskHandler}>
                  驳回
                </Button>
                <Button onClick={onPass} disabled={!taskHandler}>
                  通过
                </Button>
              </>
            )}
            <Button disabled={!taskHandler} onClick={() => setShowForwardOrder(true)}>
              转交
            </Button>
            <Button onClick={onCloseOrder} disabled={!closed}>
              关闭工单
            </Button>
          </Button.Group>
        </div>
        <div className={styles['detail-list']}>
          <Tabs>
            <Tabs.TabPane tab="基本信息" key="1">
              <BaseInfo data={repairOrderDetail} />
            </Tabs.TabPane>
            <Tabs.TabPane tab="领料记录" key="2">
              <PickMaterialRecord
                record={pickUpMaterialsRecord}
                onRefresh={() => {
                  getPickUpMaterialsRecord({
                    id: query.id,
                  })
                }}
              />
            </Tabs.TabPane>
            {/* <Tabs.TabPane tab="费用清单" key="3">
              <ChargeList />
            </Tabs.TabPane> */}
          </Tabs>
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.tool}>工单轨迹</div>
        <WorkOrderTimeLine data={workOrderTrack} current={currentHandler} />
      </div>
      <SendOrder
        visible={showSendOrder}
        onCancel={() => setShowSendOrder(false)}
        onOk={onSubmitSendOrder}
        confirmLoading={dispatchCompleteTask.loading}
      />
      <ReceieveOrder
        visible={showReceieveOrder}
        onCancel={() => setShowReceieveOrder(false)}
        onOk={onSubmitReceieveOrder}
        confirmLoading={dispatchContactCustomer.loading}
      />
      <RepairHandle
        visible={showRepairHandle}
        onCancel={() => setShowRepairHandle(false)}
        onOk={onRepairHandleConfirm}
        confirmLoading={dispatchRepairOrderHandle.loading}
      />
      <PickMaterial
        visible={showPickMaterial}
        onCancel={() => setShowPickMaterial(false)}
        onSubmit={onSubmitPickMaterial}
        confirmLoading={dispatchPickUpMaterials.loading}
      />
      <ForwardOrder
        visible={showForwardOrder}
        onCancel={() => setShowForwardOrder(false)}
        onOk={onSubmitForward}
        procInstId={repairOrderDetail?.workFlowBusiness?.procInstId}
        taskId={repairOrderDetail?.workFlowBusiness?.taskId}
        confirmLoading={dispatchCompleteTask.loading}
      />
      { contextHolder }
    </Layout>
  )
}
export default ApprovalDetail
