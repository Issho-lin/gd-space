/*
 * @Author: liuyue
 * @Date: 2023-07-06 11:01:50
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-06 16:12:45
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
  onFinish?: (values: any) => void
  confirmLoading?: boolean
}

const DormancySet: React.FC<IP> = ({ visible, onCancel, form, id, onFinish, confirmLoading }) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const handleFinish = (values: any) => {
    onFinish?.({
      ...values,
      id,
    })
  }

  return (
    <Modal open={visible} onCancel={onCancel} title={'呆滞期设置'} onOk={() => form.submit()} confirmLoading={confirmLoading}>
      <div
        style={{
          fontSize: 12,
          color: '#595959',
          marginBottom: 20,
        }}
      >
        1、设置呆滞期后，在呆滞期内未出库的物料，将显示在【呆滞品列表】中；
        <br />
        2、上级设置呆滞期后，自动赋予其未设置呆滞期的下级；其下级可单独修改呆滞期而不影响上级
      </div>
      <Form
        form={form}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 24 } }}
        layoutMode={'vertical'}
        onFinish={handleFinish}
      >
        <Form.Item label="呆滞期" name="stagnantPeriod" rules={[{ required: true }]}>
          <Input placeholder="请输入呆滞期设置" maxLength={8} addonAfter="月" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default DormancySet
