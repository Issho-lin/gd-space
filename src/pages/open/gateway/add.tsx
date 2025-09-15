import { Form, Modal, Select } from '@/components'
import { Input } from 'antd'
import type { FormInstanceType } from '@/components/form/type'
import { useCallback, useEffect } from 'react'
import { useApi } from '@/hooks'

interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  onFinish?: (values: any) => void
  projectOpt: OptionsType[]
  id?: number
  confirmLoading: boolean
}

const AddForm: React.FC<IP> = ({ visible, onCancel, form, onFinish, projectOpt, id, confirmLoading }) => {
  const { useFetchSupplierOptionsApi } = useApi('Common')
  const { fetchSupplierOptions, supplierOptions } = useFetchSupplierOptionsApi()

  useEffect(() => {
    fetchSupplierOptions({ supplierType: 8 })
  }, [fetchSupplierOptions])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const handleFinish = useCallback(
    (values: any) => {
      const projectName = projectOpt.find((item) => item.value === values.projectId)?.label

      onFinish?.({
        ...values,
        id,
        projectName,
      })
    },
    [id, onFinish, projectOpt],
  )

  return (
    <Modal
      title={`${id ? '编辑' : '新增'}网关配置`}
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      width={560}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
        style={{ paddingRight: 27, paddingLeft: 10 }}
        onFinish={handleFinish}
      >
        <Form.Item
          label="项目名称"
          name="projectId"
          rules={[{ required: true, message: '请选择项目名称' }]}
        >
          <Select
            placeholder="请选择项目名称"
            options={projectOpt}
            showSearch
            optionFilterProp="label"
            disabled={!!id}
          />
        </Form.Item>
        <Form.Item
          label="厂商名称"
          name="supplierId"
          rules={[{ required: true, message: '请选择厂商名称' }]}
        >
          <Select
            placeholder="请选择厂商名称"
            options={supplierOptions}
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item
          label="网关名称"
          name="gatewayName"
          rules={[{ required: true, message: '请输入网关名称' }]}
        >
          <Input placeholder="请输入网关名称" />
        </Form.Item>
        <Form.Item label="请求URL" name="appUrl" rules={[{ required: true }]}>
          <Input placeholder="请输入请求URL地址" />
        </Form.Item>
        <Form.Item label="密钥" name="appSecret" rules={[{ required: true }]}>
          <Input placeholder="请输入密钥" />
        </Form.Item>
        <Form.Item label="用户名称" name="appKey" rules={[{ required: true }]}>
          <Input placeholder="请输入用户名称" />
        </Form.Item>
        <Form.Item label="备注" name="remarks">
          <Input.TextArea rows={4} placeholder="请输入备注" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddForm
