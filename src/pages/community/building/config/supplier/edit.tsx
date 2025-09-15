/*
 * @Author: linqibin
 * @Date: 2022-04-27 16:44:40
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-05 19:17:20
 * @Description: 新增编辑表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect } from 'react'
import { Modal, Form, Select } from '@/components'
import { Input } from 'antd'
import { useApi } from '@/hooks'
import type { FormInstanceType } from '@/components/form/type'

type PropsType = {
  visible: boolean
  title?: string
  id?: number
  form: FormInstanceType
  onCancel?: () => void
  onFinish?: (values: any) => void
  projectOptions: OptionsType[]
}

const EditForm: React.FC<PropsType> = ({
  visible,
  title,
  form,
  onCancel,
  onFinish,
  projectOptions,
  id,
}) => {
  const { useFetchSuppliersBySupplierTypeApi } = useApi('Common')
  const { fetchSuppliersBySupplierType, supplierOptions } = useFetchSuppliersBySupplierTypeApi()
  const handleFinish = useCallback(
    (values) => {
      const {
        project: { value: projectId, label: projectName },
      } = values
      onFinish?.({
        ...values,
        id,
        projectId,
        projectName,
        project: undefined,
      })
    },
    [id, onFinish],
  )

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  useEffect(() => {
    fetchSuppliersBySupplierType({
      supplierType: 3,
    })
  }, [fetchSuppliersBySupplierType])
  return (
    <Modal
      visible={visible}
      title={title}
      width={560}
      onCancel={onCancel}
      onOk={() => form.submit()}
    >
      <Form
        form={form}
        width="87%"
        style={{ margin: 'auto', paddingRight: 16 }}
        onFinish={handleFinish}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 17 } }}
      >
        <Form.Item
          name="project"
          label="所属项目"
          rules={[{ required: true, message: '请选择项目' }]}
        >
          <Select placeholder="请选择项目" labelInValue options={projectOptions} />
        </Form.Item>
        <Form.Item
          name="buildingControlProjectNumber"
          label="楼控编号"
          rules={[{ required: true }]}
        >
          <Input placeholder="请输入楼控编号" />
        </Form.Item>
        <Form.Item name="buildingControlProjectName" label="楼控名称" rules={[{ required: true }]}>
          <Input placeholder="请输入楼控名称" />
        </Form.Item>
        <Form.Item
          name="supplierId"
          label="厂商名称"
          rules={[{ required: true, message: '请选择厂商名称' }]}
        >
          <Select placeholder="请选择厂商名称" options={supplierOptions} />
        </Form.Item>
        <Form.Item name="supplierProjectNumber" label="厂商项目编号" rules={[{ required: true }]}>
          <Input placeholder="请输入厂商项目编号" />
        </Form.Item>
        <Form.Item name="supplierProjectName" label="厂商项目名称" rules={[{ required: true }]}>
          <Input placeholder="请输入厂商项目名称" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default EditForm
