/*
 * @Author: linqibin
 * @Date: 2023-04-18 11:03:08
 * @LastEditors: linqibin
 * @LastEditTime: 2023-04-23 11:40:16
 * @Description: 限制条件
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
import { TimeRangeSelect } from './time'
import { ModeContext } from './index'

interface IP {
  visible: boolean
  onCancel?: () => void
  onSubmit?: (key: any, value: any) => void
}

const Restrict: React.FC<IP> = ({ visible, onCancel, onSubmit }) => {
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
    onSubmit?.('limitTimeList', data)
    onCancel?.()
  }
  // 提交设备选择
  const onDeviceSubmit = (data: any[]) => {
    onSubmit?.('limitProductList', data)
    onCancel?.()
  }

  return (
    <>
      <Modal
        open={visible}
        width={460}
        title="选择限制条件类型"
        onCancel={onCancel}
        onOk={onConfirmType}
      >
        {/* <p className={styles.label}>选择限制条件类型</p> */}
        <RadioCard.Group value={type} onChange={setType}>
          <Row justify="space-between">
            <Col span={12}>
              <RadioPanel
                value="device"
                name="设备"
                desc="(例如：当运行状态是关闭时)"
                icon="device"
              />
            </Col>
            <Col span={12}>
              <RadioPanel value="time" name="时间段" desc="(例如：当到达12:00时)" icon="clock" />
            </Col>
            {/* <Col span={12} style={{ marginTop: 14 }}>
              <RadioPanel value="event" name="事件" desc="(例如：当人员聚集时)" icon="event" />
            </Col> */}
          </Row>
        </RadioCard.Group>
      </Modal>
      <TimeRangeSelect
        visible={showTime}
        onCancel={() => setShowTime(false)}
        form={timeForm}
        onSubmit={onTimeSubmit}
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
export default Restrict
