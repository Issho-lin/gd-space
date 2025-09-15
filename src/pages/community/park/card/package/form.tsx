/*
 * @Author: linqibin
 * @Date: 2022-02-21 11:26:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-31 15:22:11
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Modal, Form } from '@/components'
import { Input, Select, Radio } from 'antd'
import { useApi } from '@/hooks'
import { ParkCardPackageBase } from '@/assets/define/const'
import Check, { Regs } from '@/utils/check'
import styles from './form.module.less'
import type { FormInstanceType } from '@/components/form/type'

const OperateForm: React.FC<{
  title: string
  visible: boolean
  form: FormInstanceType
  onCancel?: () => void
  onFinish?: (values: any) => void
  projectOptions: OptionsType[]
  confirmLoading: boolean
}> = ({ visible, form, onCancel, onFinish, title, projectOptions, confirmLoading }) => {
  const { useFetchParkingOptionsApi } = useApi('Common')
  const { fetchParkingOptions, parkingOptions, setParkingOptions } = useFetchParkingOptionsApi()

  // const [packageName, setPackageName] = useState('')
  const [projectId, setProjectId] = useState<number>()

  const validator = useCallback(
    (_rules: any, value: any) => {
      const minNum = form.getFieldValue('minNum')
      if (!minNum) {
        return Promise.reject(new Error('请输入最小可充值数量'))
      }
      if (!value) {
        return Promise.reject(new Error('请输入最大可充值数量'))
      }
      if (+value < +minNum) {
        return Promise.reject(new Error('请输入正确的数值范围'))
      }
      if (!Check.isInteger(minNum) || !Check.isInteger(value)) {
        return Promise.reject(new Error('请输入正整数'))
      }
      return Promise.resolve()
    },
    [form],
  )

  const handleFinish = useCallback(
    (values) => {
      onFinish?.({
        ...values,
        projectId: values.project?.value,
        projectName: values.project?.label,
        project: undefined,
      })
    },
    [onFinish],
  )

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchParkingOptions({ projectIds: [projectId] })
  }, [fetchParkingOptions, projectId])

  useEffect(() => {
    if (!visible) {
      setParkingOptions([])
      setProjectId(undefined)
    } else {
      const project = form.getFieldValue('project')
      // const _packageName = form.getFieldValue('packageName')
      if (project) {
        setProjectId(project.value)
      }
      // setPackageName(_packageName || '')
    }
  }, [form, setParkingOptions, visible])

  return (
    <Modal
      open={visible}
      width={674}
      title={title}
      onCancel={onCancel}
      onOk={() => {
        form.submit()
      }}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 15 } }}
        width={560}
        style={{ margin: 'auto' }}
        className={styles.form}
        onFinish={handleFinish}
      >
        <h3 className={styles.title}>基本信息</h3>
        <Form.Item
          label="项目名称"
          name="project"
          rules={[{ required: true, message: '请选择项目' }]}
        >
          <Select
            placeholder="选择项目"
            labelInValue
            options={projectOptions}
            // @ts-ignore
            onChange={({ value }) => {
              setProjectId(value)
              form.setFieldsValue({
                parkingLotIds: undefined,
              })
            }}
          />
        </Form.Item>
        <Form.Item
            name="packageName"
            label="套餐名称"
            rules={[{ required: true, message: '请输入套餐名称' }]}
          >
            <Input
              placeholder="请输入套餐名称"
              maxLength={50}
              showCount
              // onChange={({ target }) => setPackageName(target.value)}
            />
          </Form.Item>
        <Form.Item
          label="适用车场"
          name="parkingLotIds"
          rules={[{ required: true, message: '请选择车场' }]}
        >
          <Select placeholder="选择车场" mode="multiple">
            {parkingOptions.map((item) => (
              <Select.Option key={item.parkingLotId} value={item.parkingLotId}>
                {item.name}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item
          label="发行量"
          name="packageCount"
          rules={[{ required: true }, { pattern: Regs.number, message: '请输入正整数' }]}
        >
          <Input placeholder="请输入发行量" />
        </Form.Item>
        {/* <Form.Item
          label="车位"
          name="carport"
          rules={[{ required: true, message: '请选择车位' }]}
          initialValue={0}
        >
          <Radio.Group>
            <Radio value={0}>无固定车位</Radio>
            <Radio value={1}>一位一车</Radio>
            <Radio value={2}>一位多车</Radio>
          </Radio.Group>
        </Form.Item> */}
        <h3 className={styles.title}>费率设置</h3>
        <Form.Item label="充值基数" className="base-form-item" required>
          <Form.Item
            name="packageBase"
            noStyle
            rules={[{ required: true, message: '请选择充值基数' }]}
          >
            <Select placeholder="选择充值基数" style={{ width: 200, marginRight: 9 }}>
              {ParkCardPackageBase.map((item) => (
                <Select.Option key={item.value} value={item.value}>
                  {item.label}
                </Select.Option>
              ))}
            </Select>
          </Form.Item>
          <Form.Item
            name="packagePrice"
            noStyle
            rules={[
              { required: true, message: '请输入价格' },
              { pattern: Regs.figure, message: '请输入有效数字' },
            ]}
          >
            <Input placeholder="价格" style={{ width: 140 }} suffix="元"/>
          </Form.Item>
          {/* <span className={styles.extra}>元</span> */}
        </Form.Item>
        <Form.Item
          label="充值周期"
          name="packageCycle"
          rules={[{ required: true, message: '请选择充值周期' }]}
          initialValue={1}
        >
          <Radio.Group>
            <Radio value={0} style={{ marginRight: 74 }}>
              自然周期
            </Radio>
            <Radio value={1}>非自然周期</Radio>
          </Radio.Group>
        </Form.Item>
        <Form.Item label="可充值数量" className="recharge-count-form-item" required>
          <Form.Item name="minNum" noStyle>
            <Input style={{ width: 167 }} placeholder="最小值" />
          </Form.Item>
          &nbsp;-&nbsp;
          <Form.Item name="maxNum" noStyle rules={[{ validator }]}>
            <Input style={{ width: 167 }} placeholder="最大值" />
          </Form.Item>
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default OperateForm
