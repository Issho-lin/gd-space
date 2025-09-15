/*
 * @Author: linqibin
 * @Date: 2022-03-17 14:55:25
 * @LastEditors: linqibin
 * @LastEditTime: 2022-12-16 08:49:01
 * @Description: 财务稽核确认
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal, Form } from '@/components'
import { auditFormData } from './const'
import type { FormInstanceType } from '@/components/form/type'
import { useEffect } from 'react'
import { Input } from 'antd'

type PropsType = {
  form: FormInstanceType
  visible: boolean
  onCancel?: () => void
  onFinish?: (values: AnalyserOptions) => void
}

const AuditConfirm: React.FC<PropsType> = ({ form, visible, onCancel, onFinish }) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal visible={visible} title="稽核" onCancel={onCancel} onOk={() => form?.submit()}>
      <Form
        form={form}
        data={auditFormData}
        onFinish={onFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
      >
        <Form.Item
          name="repairAmount"
          label="追缴金额"
          required
          rules={[
            {
              validator: (_rules: any, value: string) => {
                if (!value) {
                  return Promise.reject(new Error('请输入追缴金额'))
                }
                const differenceAmount = form.getFieldValue('differenceAmount')
                if (+differenceAmount !== +value) {
                  return Promise.reject(new Error('请确认追缴金额与不平差额一致'))
                }
                return Promise.resolve()
              },
            },
          ]}
        >
          <Input placeholder="请输入追缴金额" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AuditConfirm
