/*
 * @Author: linqibin
 * @Date: 2023-04-18 09:00:52
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-08 15:40:49
 * @Description: 触发条件
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal } from '@/components'
import { Col, Row } from 'antd'
import { useContext, useState } from 'react'
import RadioCard from './radioCard'
import RadioPanel from './radioPanel'
import ProductSelect from './product'
import DeviceSelect from './device'
import { ModeContext } from './index'
// import CronSelect from './cronSelect'
import { TimeSelect } from './time'
// import styles from './trigger.less'

interface IP {
  visible: boolean
  onCancel?: () => void
  onSubmit?: (key: any, value: any) => void
}

const Trigger: React.FC<IP> = ({ visible, onCancel, onSubmit }) => {
  const { mode } = useContext(ModeContext)
  // 触发条件类型
  const [type, setType] = useState<React.Key | boolean>('time')
  //   时间弹窗显示标记
  const [showTime, setShowTime] = useState(false)
  //   设备弹窗显示标记
  const [showDevice, setShowDevice] = useState(false)
  //   确认条件类型
  const onConfirmType = () => {
    if (type === 'time') {
      setShowTime(true)
    } else {
      setShowDevice(true)
    }
  }

  // 时间选择表单对象
  const [timeForm] = Form.useForm()
  // 提交时间选择
  const onTimeSubmit = (data: any) => {
    onSubmit?.('triggerTimeList', data)
    setShowTime(false)
    onCancel?.()
  }
  // 提交设备选择
  const onDeviceSubmit = (data: any[]) => {
    console.log(data)
    onSubmit?.('triggerProductList', data)
    onCancel?.()
  }

  return (
    <>
      <Modal
        open={visible}
        width={460}
        title="选择触发条件类型"
        onCancel={onCancel}
        onOk={onConfirmType}
      >
        {/* <p className={styles.label}>选择触发条件类型</p> */}
        <RadioCard.Group value={type} onChange={setType}>
          <Row justify="space-between">
            <Col>
              <RadioPanel value="time" name="时间" desc="(例如：当到达12:00时)" icon="clock" />
            </Col>
            <Col>
              <RadioPanel
                value="device"
                name="设备"
                desc="(例如：当运行状态是关闭时)"
                icon="device"
              />
            </Col>
          </Row>
        </RadioCard.Group>
      </Modal>
      <TimeSelect
        visible={showTime}
        onCancel={() => setShowTime(false)}
        form={timeForm}
        onSubmit={onTimeSubmit}
      />
      {/* <CronSelect visible={showTime} onCancel={() => setShowTime(false)} onSubmit={onTimeSubmit} /> */}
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
export default Trigger
