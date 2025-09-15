/*
 * @Author: linqibin
 * @Date: 2023-01-13 15:36:25
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-09 15:41:19
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input } from 'antd'
import { useEffect } from 'react'

interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  onFinish?: (values: any) => void
  operate: string
  parentOpt: OptionsType[]
}

const ClassifyForm: React.FC<IP> = ({ visible, onCancel, form, onFinish, operate, parentOpt }) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      title={`${operate === 'add' ? '新增' : '编辑'}节目分类`}
      open={visible}
      onCancel={onCancel}
      onOk={() => {
        form.submit()
      }}
    >
      <Form
        form={form}
        width={460}
        onFinish={onFinish}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
      >
        <Form.Item name="typeName" label="分类名称" rules={[{ required: true }]}>
          <Input placeholder="请输入分类名称" maxLength={50} />
        </Form.Item>
        <Form.Item name="parentId" label="父级节点">
          <Select placeholder="请选择父级节点" options={parentOpt} allowClear />
        </Form.Item>
        <Form.Item name="sort" label="排序">
          <Input placeholder="请输入排序" maxLength={15} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default ClassifyForm
