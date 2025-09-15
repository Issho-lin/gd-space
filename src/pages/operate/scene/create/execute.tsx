/*
 * @Author: linqibin
 * @Date: 2023-04-18 11:19:04
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 16:14:57
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal } from '@/components'
import { Col, Row, message } from 'antd'
import { useContext, useState } from 'react'
import RadioCard from './radioCard'
import RadioPanel from './radioPanel'
import ProductSelect from './product'
import DeviceSelect from './device'
import WorkOrder from './order'
import { ModeContext } from './index'
import type { ITCTX } from './model/context'
import MessageForm from './message'
import PlanForm from './plan'

interface IP {
  visible: boolean
  onCancel?: () => void
  onSubmit?: (key: any, value: any) => void
  placeData?: ITCTX['triggerProductList']
}

const Execute: React.FC<IP> = ({ visible, onCancel, onSubmit, placeData }) => {
  const { mode } = useContext(ModeContext)
  // 触发条件类型
  const [type, setType] = useState<React.Key | boolean>('time')
  //   设备动作类型
  const [devType, setDevType] = useState<React.Key | boolean>()
  //   设备动作类型弹窗显示标记
  const [showDevType, setShowDevType] = useState(false)
  //   设备弹窗显示标记
  const [showDevice, setShowDevice] = useState(false)
  //   工单弹窗标记
  const [showOrder, setShowOrder] = useState(false)
  // 消息通知弹窗标记
  const [showMsg, setShowMsg] = useState(false)
  // 预案配置弹窗标记
  const [showPlan, setShowPlan] = useState(false)
  //   确认条件类型
  const onConfirmType = () => {
    if (type === 'device') {
      setShowDevType(true)
    } else if (type === 'workOrder') {
      setShowOrder(true)
    } else if (type === 'message') {
      setShowMsg(true)
    } else if (type === 'plan') {
      setShowPlan(true)
    }
  }
  //   确认设备动作类型
  const onConfirmDevType = () => {
    if (devType === 'hardware') {
      setShowDevice(true)
    } else if (devType === 'touch') {
      if (!placeData?.length) {
        message.info('没有触发设备，请在触发条件中添加设备')
        return
      }
      setShowDevType(false)
      onCancel?.()
      onSubmit?.(
        'activeProductList',
        placeData?.map((item) => ({
          id: item.id,
          subCategoryId: item.subCategoryId,
          subCategoryName: item.subCategoryName,
          productCode: item.productCode,
          productName: item.productName,
          productId: item.productId,
          ...(mode === 'scene'
            ? {
                devId: item.devId,
                deviceId: item.deviceId,
                deviceCode: item.deviceCode,
                deviceName: item.deviceName,
              }
            : {}),
          attributeList: [],
          serviceList: [],
        })),
      )
    }
  }
  // 提交设备选择
  const onDeviceSubmit = (data: any[]) => {
    onSubmit?.('activeProductList', data)
    onCancel?.()
    setShowDevType(false)
  }
  // 工单表单对象
  const [workOrderForm] = Form.useForm()
  // 提交工单
  const onWorkOrderSubmit = (value: any) => {
    console.log(value)
    onSubmit?.('workOrderList', value)
    onCancel?.()
    setShowOrder(false)
  }

  // 消息通知表单对象
  const [msgForm] = Form.useForm()
  // 提交消息通知
  const onMessageSubmit = (value: any) => {
    onSubmit?.('messageList', value)
    onCancel?.()
    setShowMsg(false)
  }

  // 预案配置表单对象
  const [planForm] = Form.useForm()
  // 提交预案配置
  const onPlanSubmit = (value: any) => {
    console.log(value)
    onSubmit?.('reservePlanList', value)
    onCancel?.()
    setShowPlan(false)
  }

  return (
    <>
      <Modal
        open={visible}
        width={460}
        title="选择执行动作类型"
        onCancel={onCancel}
        onOk={onConfirmType}
      >
        {/* <p className={styles.label}>选择执行动作类型</p> */}
        <RadioCard.Group value={type} onChange={setType}>
          <Row justify="space-between">
            <Col span={12}>
              <RadioPanel
                value="device"
                name="设备动作"
                desc="(例如：设置设备属性功能点)"
                icon="device"
              />
            </Col>
            <Col span={12}>
              <RadioPanel
                value="workOrder"
                name="工单"
                desc="(例如：执行发送工单动作)"
                icon="workOrder"
              />
            </Col>
            <Col span={12} style={{ marginTop: 14 }}>
              <RadioPanel
                value="message"
                name="消息通知"
                desc="(例如：执行发送平台通知动作)"
                icon="message"
              />
            </Col>
            <Col span={12} style={{ marginTop: 14 }}>
              <RadioPanel
                value="plan"
                name="预案配置"
                desc="(例如：配置发起火灾预案)"
                icon="power"
              />
            </Col>
          </Row>
        </RadioCard.Group>
      </Modal>
      <Modal
        open={showDevType}
        onCancel={() => setShowDevType(false)}
        title="选择设备动作类型"
        width={460}
        onOk={onConfirmDevType}
      >
        <RadioCard.Group value={devType} onChange={setDevType}>
          <Row justify="space-between">
            <Col>
              <RadioPanel
                value="hardware"
                name="实体设备"
                desc="（执行动作中的设备是可真实定义的实体设备时选用，场景执行时将会对设置的实体设备进行执行）"
                icon="hardware"
                style={{ height: 180 }}
              />
            </Col>
            <Col>
              <RadioPanel
                value="touch"
                name="触发设备"
                desc="（需将触发该场景执行的设备用于占位执行设备时选用，场景执行时将会自动取触发设备填充至执行条件）"
                icon="touch"
                style={{ height: 180 }}
              />
            </Col>
          </Row>
        </RadioCard.Group>
      </Modal>
      <WorkOrder
        form={workOrderForm}
        visible={showOrder}
        onCancel={() => setShowOrder(false)}
        onSubmit={onWorkOrderSubmit}
      />
      <MessageForm
        form={msgForm}
        visible={showMsg}
        onCancel={() => setShowMsg(false)}
        onFinish={onMessageSubmit}
        mode={mode}
      />
      <PlanForm
        form={planForm}
        visible={showPlan}
        onCancel={() => setShowPlan(false)}
        onSubmit={onPlanSubmit}
      />
      {mode === 'scene' ? (
        <DeviceSelect
          visible={showDevice}
          onCancel={() => setShowDevice(false)}
          onSubmit={onDeviceSubmit}
        />
      ) : (
        <ProductSelect
          visible={showDevice}
          onCancel={() => setShowDevice(false)}
          onSubmit={onDeviceSubmit}
        />
      )}
    </>
  )
}
export default Execute
