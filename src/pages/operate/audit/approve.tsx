/*
 * @Author: linqibin
 * @Date: 2022-08-05 10:47:12
 * @LastEditors: linqibin
 * @LastEditTime: 2022-08-17 08:38:15
 * @Description: 审核表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal, Form, Select } from '@/components'
import { Input } from 'antd'
import { ApproveOptions } from './const'
import { useEffect, useState } from 'react'
import type { FormInstance } from 'antd'

const ApproveForm: React.FC<{
  form: FormInstance
  visible: boolean
  confirmLoading: boolean
  onCancel?: () => void
  onFinish?: (values: any) => void
}> = ({ form, visible, onCancel, onFinish, confirmLoading }) => {
  const [resonReqiured, setResonRequired] = useState(false)
  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setResonRequired(false)
    }
  }, [form, visible])
  return (
    <Modal title="审核" open={visible} confirmLoading={confirmLoading} onOk={() => form.submit()} onCancel={onCancel}>
      <Form
        form={form}
        onFinish={onFinish}
        layout={{ wrapperCol: { span: 14 }, labelCol: { span: 6 } }}
      >
        <Form.Item
          label="审核状态"
          name="approveStatus"
          rules={[{ required: true, message: '请选择审核状态' }]}
        >
          <Select
            options={ApproveOptions}
            placeholder="请选择审核状态"
            onChange={(e) => setResonRequired(e === 2)}
          />
        </Form.Item>
        <Form.Item
          label="备注"
          name="unpassReason"
          rules={[{ required: resonReqiured, message: '请填写审核不通过的原因' }]}
        >
          <Input.TextArea rows={4} placeholder="请备注审核原因" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default ApproveForm
