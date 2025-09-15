/*
 * @Author: linqibin
 * @Date: 2023-04-17 14:53:15
 * @LastEditors: linqibin
 * @LastEditTime: 2023-04-20 11:03:42
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import { Col, DatePicker, Row, TimePicker } from 'antd'
import { useEffect, useState } from 'react'
import { DateCycleOpt, WeekdaysOpt } from './const'
import CheckCard from './checkCard'
import type { FormInstance } from 'antd'
import dayjs from 'dayjs'

interface IP {
  visible: boolean
  form: FormInstance
  onSubmit?: (values: any) => void
  onCancel?: () => void
}

export const TimeSelect: React.FC<IP> = ({ visible, form, onCancel, onSubmit }) => {
  const [timeType, setTimeType] = useState<number>()
  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setTimeType(undefined)
    }
  }, [form, visible])

  useEffect(() => {
    if (timeType === 2) {
      form.setFieldsValue({
        timeWeek: [1, 2, 3, 4, 5, 6, 7],
      })
    }
  }, [form, timeType])

  const validator = (_rules: any, values: any) => {
    if (!values) {
      return Promise.reject(new Error('请选择要重复的日期'))
    }
    return Promise.resolve()
  }

  const onFinish = (values: any) => {
    const { triggerTime, timeType: type, timeWeek, range } = values
    const cycleTime =
      timeType === 1
        ? {}
        : type === 2
        ? { timeWeek: timeWeek.join(',') }
        : {
            startTime: dayjs(range[0]).format('YYYY-MM-DD'),
            endTime: dayjs(range[1]).format('YYYY-MM-DD'),
          }
    onSubmit?.({
      triggerTime: dayjs(triggerTime).format('HH:mm:ss'),
      timeType: type,
      ...cycleTime,
    })
    onCancel?.()
  }
  return (
    <Modal title="时间" open={visible} onCancel={onCancel} onOk={() => form.submit()}>
      <Form form={form} onFinish={onFinish}>
        <Form.Item
          name="triggerTime"
          label="触发时间"
          rules={[{ required: true, message: '请选择触发时间' }]}
        >
          <TimePicker placeholder="请选择触发时间" style={{ width: 290 }} />
        </Form.Item>
        <Form.Item
          name="timeType"
          label="重复周期"
          rules={[{ required: true, message: '请选择重复周期类型' }]}
        >
          <Select
            options={DateCycleOpt}
            onChange={setTimeType}
            placeholder="请选择重复周期"
            style={{ width: 290 }}
          />
        </Form.Item>
        {timeType === 2 && (
          <Form.Item
            name="timeWeek"
            label={<span style={{ opacity: 0 }} />}
            colon={false}
            rules={[{ validator }]}
          >
            <CheckCard.Group>
              <Row gutter={0}>
                {WeekdaysOpt.map((item) => (
                  <Col key={item.value} span={5}>
                    <CheckCard value={item.value}>{item.label}</CheckCard>
                  </Col>
                ))}
              </Row>
            </CheckCard.Group>
          </Form.Item>
        )}
        {timeType === 3 && (
          <Form.Item
            name="range"
            label={<span style={{ opacity: 0 }} />}
            colon={false}
            rules={[{ validator }]}
          >
            <DatePicker.RangePicker placeholder={['开始日期', '截止日期']} style={{ width: 290 }} />
          </Form.Item>
        )}
      </Form>
    </Modal>
  )
}

export const TimeRangeSelect: React.FC<IP> = ({ visible, form, onCancel, onSubmit }) => {
  const [timeType, setTimeType] = useState<number>()
  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setTimeType(undefined)
    }
  }, [form, visible])

  useEffect(() => {
    if (timeType === 2) {
      form.setFieldsValue({
        timeWeek: [1, 2, 3, 4, 5, 6, 7],
      })
    }
  }, [form, timeType])

  const validator = (_rules: any, values: any) => {
    if (!values) {
      return Promise.reject(new Error('请选择要重复的日期'))
    }
    return Promise.resolve()
  }

  const onFinish = (values: any) => {
    const { limitTime, timeType: type, timeWeek, range } = values
    const cycleTime =
      timeType === 1
        ? {}
        : type === 2
        ? { timeWeek: timeWeek.join(',') }
        : {
            startTime: dayjs(range[0]).format('YYYY-MM-DD'),
            endTime: dayjs(range[1]).format('YYYY-MM-DD'),
          }
    const [limitStartTime, limitEndTime] = limitTime.map((item: any) =>
      dayjs(item).format('HH:mm:ss'),
    )
    onSubmit?.({
      timeType: type,
      limitStartTime,
      limitEndTime,
      ...cycleTime,
    })
    onCancel?.()
  }
  return (
    <Modal title="时间" open={visible} onCancel={onCancel} onOk={() => form.submit()}>
      <Form form={form} onFinish={onFinish}>
        <Form.Item
          name="limitTime"
          label="限制时间"
          rules={[{ required: true, message: '请选择限制时间' }]}
        >
          <TimePicker.RangePicker
            placeholder={['限制起始时间', '限制截止时间']}
            style={{ width: 290 }}
          />
        </Form.Item>
        <Form.Item
          name="timeType"
          label="重复周期"
          rules={[{ required: true, message: '请选择重复周期类型' }]}
        >
          <Select
            options={DateCycleOpt}
            onChange={setTimeType}
            placeholder="请选择重复周期"
            style={{ width: 290 }}
          />
        </Form.Item>
        {timeType === 2 && (
          <Form.Item
            name="timeWeek"
            label={<span style={{ opacity: 0 }} />}
            colon={false}
            rules={[{ validator }]}
          >
            <CheckCard.Group>
              <Row gutter={0}>
                {WeekdaysOpt.map((item) => (
                  <Col key={item.value} span={5}>
                    <CheckCard value={item.value}>{item.label}</CheckCard>
                  </Col>
                ))}
              </Row>
            </CheckCard.Group>
          </Form.Item>
        )}
        {timeType === 3 && (
          <Form.Item
            name="range"
            label={<span style={{ opacity: 0 }} />}
            colon={false}
            rules={[{ validator }]}
          >
            <DatePicker.RangePicker placeholder={['开始日期', '截止日期']} style={{ width: 290 }} />
          </Form.Item>
        )}
      </Form>
    </Modal>
  )
}
