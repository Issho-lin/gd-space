/*
 * @Author: linqibin
 * @Date: 2023-07-12 08:35:34
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 17:52:08
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal } from '@/components'
import { useApi } from '@/hooks'
import type { FormInstance } from 'antd'
import { Input, Select } from 'antd'
import { useEffect } from 'react'

interface IP {
  visible: boolean
  onCancel?: () => void
  onFinish?: (value: any) => void
  form: FormInstance
  projectOpts?: OptionsType[]
  id?: number
  confirmLoading?: boolean
}

const AddWorkOrderType: React.FC<IP> = ({ visible, onCancel, form, projectOpts, onFinish, id, confirmLoading }) => {
  const {
    WorkOrderType: { useWorkOrderTypeList },
  } = useApi('Facility')
  const { workOrderTypeList } = useWorkOrderTypeList()

  const handleFinish = (value: any) => {
    const projectName = projectOpts?.find((item) => item.value === value.projectId)?.label
    const typeName = workOrderTypeList?.find((item) => item.typeCode === value.typeCode)?.typeName
    onFinish?.({
      ...value,
      projectName,
      typeName,
      typeStatus: 0,
      // typeStatus: +value.typeStatus,
    })
  }
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={id ? '编辑工单类型' : '创建工单类型'}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layoutMode="vertical"
        layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
        style={{ padding: '0 30px' }}
        onFinish={handleFinish}
      >
        <Form.Item label="所属项目" name="projectId" rules={[{ required: true }]}>
          <Select options={projectOpts} placeholder="请选择所属机构/项目" disabled={!!id} />
        </Form.Item>
        <Form.Item label="工单类型名称" name="typeCode" rules={[{ required: true }]}>
          <Select placeholder="请选择工单类型" disabled={!!id}>
            {workOrderTypeList.map((item) => (
              <Select.Option key={item.typeCode} value={item.typeCode}>
                {item.typeName}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item label="工单说明" name="typeDesc">
          <Input.TextArea rows={4} maxLength={200} showCount />
        </Form.Item>
        {/* <Form.Item label="是否启用" name="typeStatus" valuePropName="checked">
          <Switch />
        </Form.Item> */}
      </Form>
    </Modal>
  )
}
export default AddWorkOrderType
