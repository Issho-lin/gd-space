/*
 * @Author: linqibin
 * @Date: 2023-07-12 08:35:34
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 15:12:05
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal } from '@/components'
import type { FormInstance } from 'antd'
import { Input } from 'antd'
import { useEffect } from 'react'

interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  id?: number
  onFinish?: (value: any) => void
  sibilings: boolean
  confirmLoading?: boolean
}

const AddKnowledgeType: React.FC<IP> = ({
  visible,
  onCancel,
  form,
  id,
  onFinish,
  sibilings,
  confirmLoading,
}) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={id ? '编辑' : sibilings ? '新增同级' : '新增下级'}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layoutMode="vertical"
        layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
        style={{ padding: '0 30px' }}
        onFinish={onFinish}
      >
        <Form.Item label="所属分类" name="parentName">
          <Input disabled />
        </Form.Item>
        <Form.Item
          label="分类名称"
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

        <Form.Item label="用途说明" name="purposeDesc">
          <Input.TextArea style={{ width: '100%' }} rows={4} maxLength={200} showCount />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddKnowledgeType
