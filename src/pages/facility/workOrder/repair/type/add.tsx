/*
 * @Author: linqibin
 * @Date: 2023-07-12 08:35:34
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-13 16:46:08
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal } from '@/components'
import type { FormInstance } from 'antd'
import { InputNumber } from 'antd'
import { Input } from 'antd'
import { useEffect } from 'react'

interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  id?: number
  onFinish?: (value: any) => void
}

const AddWorkOrderRepairType: React.FC<IP> = ({ visible, onCancel, form, id, onFinish }) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      visible={visible}
      onCancel={onCancel}
      title={id ? '编辑维修种类' : '新增维修种类'}
      onOk={() => form.submit()}
    >
      <Form
        form={form}
        layoutMode="vertical"
        layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
        style={{ padding: '0 30px' }}
        onFinish={onFinish}
      >
        <Form.Item label="父级项" name="parentName">
          <Input disabled />
        </Form.Item>
        <Form.Item
          label="种类名称"
          name="name"
          required
          rules={[
            {
              validator: (_, value) => {
                if (!value || !value.trim()) {
                  return Promise.reject(new Error('请输入种类名称'))
                }
                return Promise.resolve()
              },
            },
          ]}
        >
          <Input maxLength={50} showCount />
        </Form.Item>
        <Form.Item label="定额工时（分钟）" name="manHour">
          <InputNumber style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item label="人工费" name="cost">
          <InputNumber style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item label="排序" name="sort">
          <InputNumber style={{ width: '100%' }} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddWorkOrderRepairType
