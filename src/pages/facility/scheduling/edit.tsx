/*
 * @Author: linqibin
 * @Date: 2023-05-29 08:56:30
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-29 10:24:40
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import type { FormInstance } from 'antd'
import { Input } from 'antd'

interface IProps {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  onFinish?: (values: any) => void
  classesList?: OptionsType[]
  confirmLoading?: boolean
}

const EditClasses: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  onFinish,
  classesList,
  confirmLoading,
}) => {
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title="设置班次"
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
        onFinish={onFinish}
      >
        <Form.Item label="姓名" name="employeeName">
          <Input disabled />
        </Form.Item>
        <Form.Item label="日期" name="schedulingTime">
          <Input disabled />
        </Form.Item>
        <Form.Item
          label="班次"
          name="schedulingClassesManageId"
          rules={[{ required: true, message: '请选择班次' }]}
        >
          <Select options={classesList} placeholder="请选择班次" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default EditClasses
