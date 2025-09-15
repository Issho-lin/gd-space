/*
 * @Author: linqibin
 * @Date: 2024-08-13 11:48:00
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-29 09:03:37
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, Select } from '@components'
import { type FormInstance, Checkbox, Col, DatePicker, Form, Input, Row, TimePicker } from 'antd'
import {
  DATE_CYCLE_TYPE_OPTIONS,
  METER_TYPE_OPTIONS,
  MONDAYS,
  TYPE_IN_ITEMS,
  WEEK_DAY_OPTIONS,
  // EXPIRATION_REMINDER_TIME_OPTIONS,
} from './const'
import { useEffect } from 'react'
import RadioCard from '@/pages/operate/scene/create/radioCard'
import dayjs from 'dayjs'
import { useApi } from '@hooks'

type FieldProps = {
  meterType: string
  enable: boolean
  items: string[]
  meterIds: string[]
  effectiveCycle: string[]
  executeCycle: string
  executeTime: string[]
  expirationReminderTime: string
  timeWeek?: string
  timeMonth?: string
}

interface IProps {
  visible: boolean
  form: FormInstance
  onClose: () => void
  onFinish: (data: any) => void
  title: string
  confirmLoading?: boolean
  projectId?: number
}
const CreateModal: React.FC<IProps> = ({
  visible,
  onClose,
  form,
  onFinish,
  title,
  confirmLoading,
  projectId,
}) => {
  const executeCycle = Form.useWatch('executeCycle', form)
  const meterType = Form.useWatch('meterType', form)

  const { useFloorDeviceApi } = useApi('DeviceManage')
  const { getDeviceListByFloor, deviceList } = useFloorDeviceApi()

  useEffect(() => {
    if (!visible || !projectId || !meterType) {
      return
    }
    getDeviceListByFloor({
      projectId,
      categoryId: 'energy_consu',
      subCategoryId: 'metering_system',
      typeCode: meterType,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [meterType, projectId, visible])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const onSubmit = (data: FieldProps) => {
    console.log(data)
    const params = {
      ...data,
      items: undefined,
      effectiveCycle: data.effectiveCycle.map((item) => dayjs(item).format('YYYY-MM-DD')).join('~'),
      executeTime: data.executeTime.map((item) => dayjs(item).format('HH:mm')).join('~'),
      currentReadingRequired: data.items.includes('currentReadingRequired'),
      previousReadingRequired: data.items.includes('previousReadingRequired'),
      dosageRequired: data.items.includes('dosageRequired'),
      meterReadingTimeRequired: data.items.includes('meterReadingTimeRequired'),
      meterIds: data.meterIds.join(','),
      cycleDimension:
        data.executeCycle === 'day'
          ? ''
          : data.executeCycle === 'week'
          ? data.timeWeek
          : data.timeMonth,
    }
    onFinish(params)
  }
  return (
    <Modal
      open={visible}
      onOk={() => form.submit()}
      onCancel={onClose}
      title={title}
      width={600}
      confirmLoading={confirmLoading}
    >
      <Form form={form} onFinish={onSubmit} labelCol={{ span: 6 }} wrapperCol={{ span: 16 }}>
        <Form.Item
          label="计划名称"
          name="planName"
          rules={[{ required: true, message: '请输入计划名称' }]}
        >
          <Input placeholder="请输入计划名称" autoComplete="off" maxLength={100} showCount />
        </Form.Item>
        <Form.Item
          label="表具类型"
          name="meterType"
          rules={[{ required: true, message: '请选择表具类型' }]}
        >
          <Select placeholder="请选择表具类型" options={METER_TYPE_OPTIONS} />
        </Form.Item>
        <Form.Item
          label="录入指标"
          name="items"
          rules={[{ required: true, message: '请选择录入指标' }]}
        >
          <Checkbox.Group>
            <Row style={{ paddingTop: 4, paddingLeft: 10 }}>
              {TYPE_IN_ITEMS.map((item) => (
                <Col key={item.value} span={12}>
                  <label style={{ display: 'inline-block', width: 70 }}>{item.label}</label>
                  <Checkbox value={item.value}>必输</Checkbox>
                </Col>
              ))}
            </Row>
          </Checkbox.Group>
        </Form.Item>
        <Form.Item
          label="选择表具"
          name="meterIds"
          rules={[{ required: true, message: '请选择表具' }]}
        >
          <Select placeholder="请选择表具" mode="multiple" options={deviceList} />
        </Form.Item>
        <Form.Item
          label="生效周期"
          name="effectiveCycle"
          rules={[{ required: true, message: '请选择生效周期' }]}
        >
          <DatePicker.RangePicker style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item
          label="执行周期"
          name="executeCycle"
          rules={[{ required: true, message: '请选择执行周期' }]}
        >
          <Select options={DATE_CYCLE_TYPE_OPTIONS} placeholder="请选择执行周期" />
        </Form.Item>
        {executeCycle === 'week' && (
          <Form.Item
            name="timeWeek"
            label={<span style={{ opacity: 0 }} />}
            colon={false}
            required={false}
            rules={[{ required: true, message: '请选择具体的执行周期' }]}
          >
            <RadioCard.Group>
              <Row gutter={0}>
                {WEEK_DAY_OPTIONS.map((item) => (
                  <Col key={item.value} span={5}>
                    <RadioCard value={item.value}>{item.label}</RadioCard>
                  </Col>
                ))}
              </Row>
            </RadioCard.Group>
          </Form.Item>
        )}
        {executeCycle === 'month' && (
          <Form.Item
            name="timeMonth"
            label={<span style={{ opacity: 0 }} />}
            colon={false}
            required={false}
            rules={[{ required: true, message: '请选择具体的执行周期' }]}
          >
            <RadioCard.Group>
              <Row>
                {MONDAYS.map((item) => (
                  <Col span={3} key={item}>
                    <RadioCard value={item}>{item}</RadioCard>
                  </Col>
                ))}
              </Row>
            </RadioCard.Group>
          </Form.Item>
        )}
        <Form.Item
          label="执行时间"
          name="executeTime"
          rules={[{ required: true, message: '请选择执行时间' }]}
        >
          <TimePicker.RangePicker style={{ width: '100%' }} showSecond={false} />
        </Form.Item>
        {/* <Form.Item label="到期提醒时间" name="expirationReminderTime">
          <Select options={EXPIRATION_REMINDER_TIME_OPTIONS} suffixIcon={<span>时</span>} />
        </Form.Item> */}
      </Form>
    </Modal>
  )
}
export default CreateModal
