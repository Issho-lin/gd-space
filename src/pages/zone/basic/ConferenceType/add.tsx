/*
 * @Author: liuyue
 * @Date: 2024-11-04 14:49:56
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-25 11:49:52
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Modal } from '@components'
import { Form, Input } from 'antd'
import { useCallback } from 'react'
const AddModel: React.FC<{
  onFinish: (values: any) => void
  form?: any
  onOk?: () => void
  onCancel: () => void
  showModal: boolean
  id?: any
  confirmLoading?: boolean
}> = ({ onFinish, form, onOk, onCancel, showModal, id, confirmLoading }) => {
  const onFormFinish = useCallback(
    (values) => {
      onFinish({
        ...values,
        id: id,
      })
    },
    [id, onFinish],
  )
  return (
    <Modal
      open={showModal}
      onOk={onOk}
      onCancel={onCancel}
      title={id ? '编辑会议室类型' : '新增会议室类型'}
      width={760}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        labelCol={{
          span: 5,
        }}
        wrapperCol={{
          span: 16,
        }}
        onFinish={onFormFinish}
        style={{ margin: 'auto' }}
      >
        <Form.Item
          name={['roomTypeName']}
          label={'会议室类型名称'}
          rules={[{ required: true, message: '请输入会议室类型名称' }]}
          colon={false}
        >
          <Input placeholder="请输入会议室类型名称" maxLength={50} showCount />
        </Form.Item>

        <Form.Item
          name="remarks"
          label={'备注'}
          colon={false}
          required={false}
          labelCol={{
            span: 5,
          }}
          wrapperCol={{
            span: 16,
          }}
        >
          <Input.TextArea placeholder="请输入备注" maxLength={500} showCount rows={4} />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default AddModel
