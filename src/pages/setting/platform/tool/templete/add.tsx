/*
 * @Author: liuyue
 * @Date: 2024-11-20 14:11:23
 * @LastEditors: liuyue
 * @LastEditTime: 2024-11-20 16:53:45
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Modal } from '@components'
import { Form, Input, Select } from 'antd'
const AddModel: React.FC<{
  onFinish: (values: any) => void
  form?: any
  onOk?: () => void
  onCancel: () => void
  showModal: boolean
  id?: any
  confirmLoading?: boolean
  projectOptions: OptionsType[]
}> = ({ onFinish, form, onOk, onCancel, showModal, id, projectOptions, confirmLoading }) => {
  return (
    <Modal
      open={showModal}
      onOk={onOk}
      onCancel={onCancel}
      title={id ? '编辑模板' : '新增模板'}
      width={700}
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
        onFinish={(v) => onFinish({ ...v, id })}
        style={{ margin: 'auto' }}
      >
        <Form.Item
          name={['name']}
          label={'模板名称'}
          rules={[{ required: true, message: '请输入模板名称' }]}
          colon={false}
        >
          <Input placeholder="请输入模板名称" maxLength={50} showCount />
        </Form.Item>
        <Form.Item
          name="projectId"
          label="所属项目"
          rules={[{ required: true, message: '请选择项目' }]}
        >
          <Select
            placeholder="请选择项目"
            options={projectOptions}
            showSearch
            optionFilterProp="label"
            disabled={!!id}
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default AddModel
