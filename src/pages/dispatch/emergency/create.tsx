/*
 * @Author: linqibin
 * @Date: 2024-07-25 14:38:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-08 09:33:44
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, Select } from '@components'
import { useApi } from '@hooks'
import { Form, Input, type FormInstance } from 'antd'
import { useEffect } from 'react'

export type FieldType = {
  reserveName: string
  libId: number
  reserveDesc: string
}

interface IProps {
  visible: boolean
  onCancel?: VoidFunction
  confirmLoading?: boolean
  form: FormInstance
  projectId?: number
  title: string
  onFinish?: (value: FieldType) => void
}

const CreateModal: React.FC<IProps> = ({
  visible,
  onCancel,
  confirmLoading,
  form,
  onFinish,
  projectId,
  title,
}) => {
  const {
    DispatchLibrary: { useLibListApi },
  } = useApi('Dispatch')
  const { getPlanLibraryList, libList } = useLibListApi()

  useEffect(() => {
    if (!projectId) {
      return
    }
    getPlanLibraryList({ projectId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [projectId])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      confirmLoading={confirmLoading}
      onOk={() => form.submit()}
      title={title}
    >
      <Form form={form} onFinish={onFinish} labelCol={{ span: 6 }} wrapperCol={{ span: 14 }}>
        <Form.Item label="预案名称" name="reserveName" rules={[{ required: true }]}>
          <Input placeholder="请输入预案名称" maxLength={50} showCount />
        </Form.Item>
        <Form.Item
          label="预案库"
          name="libId"
          rules={[{ required: true, message: '请选择预案库' }]}
        >
          <Select options={libList} placeholder="请选择预案库" />
        </Form.Item>
        <Form.Item label="预案描述" name="reserveDesc" rules={[{ required: true }]}>
          <Input.TextArea rows={4} maxLength={500} showCount />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default CreateModal
