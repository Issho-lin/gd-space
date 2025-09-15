/*
 * @Author: linqibin
 * @Date: 2022-02-23 14:35:17
 * @LastEditors: liuyue
 * @LastEditTime: 2022-12-20 09:34:51
 * @Description: 月卡延期
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Modal, Form, SubTitle } from '@/components'
import Basic from './basic'
import { buildPeriodList } from './const'
import { useEndTime } from './hooks'
import styles from './postpone.module.less'
import type { FormInstanceType } from '@/components/form/type'
import type { ConstantsType } from '@/api/common'
import dayjs from 'dayjs'
import { Col, DatePicker, Input, Row, Select } from 'antd'

type PropsType = {
  visible: boolean
  onCancel?: () => void
  basicForm: FormInstanceType
  form: FormInstanceType
  payTypes: ConstantsType[]
  onFinish?: (values: any) => void
  carPicList: string[]
  maxNum: number
  packageBase: number
  confirmLoading: boolean
}

export default function ({
  visible,
  onCancel,
  basicForm,
  form,
  payTypes,
  onFinish,
  carPicList,
  maxNum,
  packageBase,
  confirmLoading
}: PropsType) {
  const [quantity, setQuantity] = useState(0)
  const [tranAmount, setTranAmount] = useState(0)
  const [startTime, setStartTime] = useState<string>('')
  const [packageCycle, setPackageCycle] = useState<number>()
  const [limitDate, setLimitDate] = useState<string>('')

  const [endTime] = useEndTime({
    startTime,
    quantity,
    packageBase,
    packageCycle,
  })

  const handleChangeQuantity = useCallback(
    (value) => {
      setQuantity(value)
      const price = form.getFieldValue('packagePrice')
      setTranAmount(price * value)
    },
    [form],
  )

  const handleFinish = useCallback(
    (values) => {
      onFinish?.({
        startTime: dayjs(values.startTime).format('YYYY-MM-DD'),
        quantity: values.quantity,
        payType: values.payType,
        cashAmount: values.cashAmount,
      })
    },
    [onFinish],
  )

  useEffect(() => {
    if (visible) {
      const start = form.getFieldValue('startTime')
      const cycle = form.getFieldValue('packageCycle')
      const date = basicForm.getFieldValue('endTime')
      setLimitDate(date)
      setStartTime(dayjs(start).format('YYYY-MM-DD'))
      setPackageCycle(cycle)
    } else {
      setStartTime('')
      setPackageCycle(undefined)
      setQuantity(0)
      setTranAmount(0)
      setLimitDate('')
      form.resetFields()
    }
  }, [basicForm, form, visible])

  return (
    <Modal
      open={visible}
      title="月卡延期"
      width={760}
      onCancel={onCancel}
      onOk={() => {
        form.submit()
      }}
      className={styles['postpone-modal']}
      confirmLoading={confirmLoading}
    >
      <Basic form={basicForm} carPicList={carPicList} />
      <div className={styles.form}>
        <SubTitle style={{ marginTop: 2, marginBottom: 12 }}>业务办理</SubTitle>
        <Form
          form={form}
          width={670}
          layout={{ labelCol: { span: 7 }, wrapperCol: { span: 17 } }}
          onFinish={handleFinish}
        >
          <Row gutter={32}>
            <Col span={12}>
              <Form.Item name="packageBaseName" label="充值基数">
                <span>{form?.getFieldValue('packageBaseName')}</span>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="packageCycleName" label="充值周期">
                <span>{form?.getFieldValue('packageCycleName')}</span>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="purchasableCount" label="可充值数">
                <span>{form?.getFieldValue('purchasableCount')}</span>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="quantity"
                label="延期时长"
                rules={[{ required: true, message: '请选择延期时长' }]}
              >
                <Select onChange={handleChangeQuantity} placeholder="选择延期时长">
                  {buildPeriodList(packageBase, maxNum).map((item) => (
                    <Select.Option key={item.value} value={item.value}>
                      {item.label}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item name="startTime" label="开始时间">
                <DatePicker
                  style={{ width: '100%' }}
                  onChange={(v) => setStartTime(dayjs(v).format('YYYY-MM-DD'))}
                  allowClear={false}
                  disabledDate={(cur) => {
                    return (
                      cur &&
                      (dayjs().subtract(1, 'day').isAfter(cur) ||
                        cur < dayjs(limitDate).endOf('day'))
                    )
                  }}
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="结束时间">
                <span>{endTime}</span>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="优惠金额">
                <span>¥ 0.00</span>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="应付金额">
                <span>¥ {tranAmount || '--'}</span>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="payType"
                label="支付方式"
                rules={[{ required: true, message: '请选择支付方式' }]}
              >
                <Select placeholder="选择支付方式">
                  {payTypes.map((item) => (
                    <Select.Option key={item.code} value={item.code}>
                      {item.name}
                    </Select.Option>
                  ))}
                </Select>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                name="cashAmount"
                label="实付金额"
                rules={[
                  { required: true, message: '' },
                  {
                    validator: (_rules: any, value: any) => {
                      if (!value) {
                        return Promise.reject(new Error('请输入实付金额'))
                      } else if (+value !== +tranAmount) {
                        return Promise.reject(new Error('实付金额与应付金额不一致'))
                      }
                      return Promise.resolve()
                    },
                  },
                ]}
              >
                <Input placeholder="确认实付金额" />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </div>
    </Modal>
  )
}
