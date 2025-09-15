import type { FormInstance } from 'antd'
import { Modal, Form } from '@/components'
import { Input } from 'antd'
interface IProps {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  addLevel: string
  id?: number
  onFinish?: (values: any) => void
  confirmLoading?: boolean
}
const AddMajor: React.FC<IProps> = ({ visible, onCancel, addLevel, form, id, onFinish, confirmLoading }) => {
  const handleFinish = (values: any) => {
    onFinish?.({
      ...values,
      id,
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
        {addLevel === 'children' && (
          <Form.Item label="所属上级" name="parentName">
            <Input disabled autoComplete="off" />
          </Form.Item>
        )}
        {!!id && (
          <Form.Item label="专业类别编码" name="code">
            <Input disabled autoComplete="off" />
          </Form.Item>
        )}
        <Form.Item
          label="专业类别名称"
          name="classificationName"
          rules={[{ required: true }, { max: 50, message: '不超过五十个字符' }]}
        >
          <Input placeholder="请输入分类名称" maxLength={50} autoComplete="off" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddMajor
