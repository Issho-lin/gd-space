import { Form, Modal } from '@/components'
import type { FormInstance } from 'antd'
import { Input } from 'antd'
import { useEffect } from 'react'
interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  addLevel: string
  id?: number
  onFinish?: (values: any) => void
  confirmLoading?: boolean
}

const AddClassify: React.FC<IP> = ({ visible, onCancel, form, addLevel, id, onFinish, confirmLoading }) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const handleFinish = (values: any) => {
    onFinish?.({
      ...values,
      id,
      addLevel,
    })
  }

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={`${!!id ? '编辑' : '新增'}${addLevel === 'sibling' ? '同级' : '下级'}`}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        onFinish={handleFinish}
      >
        <Form.Item label="上级分类" name="parentName">
          <Input disabled />
        </Form.Item>
        {!!id && (
          <Form.Item label="分类编码" name="code" rules={[{ required: true }]}>
            <Input placeholder="请输入分类编码" disabled={!!id} />
          </Form.Item>
        )}
        <Form.Item label="分类名称" name="classificationName" rules={[{ required: true }]}>
          <Input placeholder="请输入分类名称" maxLength={20} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddClassify
