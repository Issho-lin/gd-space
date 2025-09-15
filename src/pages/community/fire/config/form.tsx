/*
 * @Author: linqibin
 * @Date: 2022-12-21 15:39:53
 * @LastEditors: GEMDALE\linqibin linqibin@gemdale.com
 * @LastEditTime: 2022-12-29 14:42:46
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import { Input } from 'antd'
import { useApi } from '@/hooks'
import type { FormInstance } from 'antd'
import { useCallback, useEffect, useMemo } from 'react'

interface IP {
  visible: boolean
  onCancel?: () => void
  onConfirm?: (value: any) => void
  form: FormInstance
  isEdit: boolean
  confirmLoading: boolean
}

const OperationForm: React.FC<IP> = ({ visible, onCancel, onConfirm, form, isEdit, confirmLoading }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { useFireSupplierApi } = useApi('FireConfig')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { supplierOpt, fetchFireSupplier } = useFireSupplierApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const onChangeProject = useCallback(
    (v) => {
      fetchFireSupplier({ projectId: v })
      form.setFieldsValue({ supplierId: undefined })
    },
    [fetchFireSupplier, form],
  )

  const onFinish = useCallback(
    (v) => {
      const { projectId, supplierId } = v
      const projectName = projectOptions.find((item) => item.value === projectId)?.label
      const supplierName = supplierOpt.find((item) => item.value === supplierId)?.label
      onConfirm?.({
        ...v,
        projectName,
        supplierName,
      })
    },
    [onConfirm, projectOptions, supplierOpt],
  )

  const curSupplier = useMemo(() => {
    if (!visible) {
      return []
    }
    const supplierId = form.getFieldValue('supplierId')
    const supplierName = form.getFieldValue('supplierName')
    return [
      {
        label: supplierName,
        value: supplierId,
      },
    ]
  }, [form, visible])

  return (
    <Modal
      open={visible}
      onOk={() => form.submit()}
      onCancel={onCancel}
      title="新增项目配置"
      width={460}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 8 }, wrapperCol: { span: 12 } }}
        onFinish={onFinish}
      >
        <Form.Item
          label="项目名称"
          name="projectId"
          rules={[{ required: true, message: '请选择项目名称' }]}
        >
          <Select
            placeholder="请选择项目名称"
            options={projectOptions}
            onChange={onChangeProject}
            disabled={isEdit}
          />
        </Form.Item>
        <Form.Item
          label="厂商名称"
          name="supplierId"
          rules={[{ required: true, message: '请选择厂商名称' }]}
        >
          <Select
            placeholder="请选择厂商名称"
            options={isEdit ? curSupplier : supplierOpt}
            disabled={isEdit}
          />
        </Form.Item>
        <Form.Item
          label="关联单位ID"
          name="relatedId"
          rules={[{ required: true, message: '请输入关联单位ID' }]}
        >
          <Input placeholder="请输入关联单位ID" />
        </Form.Item>
        <Form.Item
          label="关联单位名称"
          name="ownerName"
          rules={[{ required: true, message: '请输入关联单位名称' }]}
        >
          <Input placeholder="请输入关联单位名称" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default OperationForm
