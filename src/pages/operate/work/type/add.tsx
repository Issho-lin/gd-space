/*
 * @Author: liuyue
 * @Date: 2023-04-11 14:47:59
 * @LastEditors: liuyue
 * @LastEditTime: 2023-05-09 11:50:01
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal } from '@/components'
import FormatInput from '@/components/form/formatInput'
import type { FormInstanceType } from '@/components/form/type'
import { Input, Switch } from 'antd'
import { useEffect } from 'react'

interface IP {
  visible: boolean
  form: FormInstanceType
  onCancel?: () => void
  onFinish?: (values: any) => void
}

const AddForm: React.FC<IP> = ({ visible, form, onCancel, onFinish }) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal title="创建工单类型" open={visible} onCancel={onCancel} onOk={() => form.submit()}>
      <Form
        form={form}
        onFinish={onFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
      >
        <Form.Item label="工单类型名称" name="typeName" rules={[{ required: true }]}>
          <FormatInput
            placeholder="请输入工单类型名称"
            maxLength={50}
            form={form as any}
            name="typeName"
          />
        </Form.Item>
        <Form.Item label="工单说明" name="typeDesc" rules={[{ required: false }]}>
          <Input.TextArea rows={6} placeholder="请输入工单说明" />
        </Form.Item>
        <Form.Item label="是否启用" valuePropName="checked" name="enableFlag">
          <Switch />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddForm
