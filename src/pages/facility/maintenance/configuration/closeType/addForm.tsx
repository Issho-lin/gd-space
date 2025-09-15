import type { FormInstanceType } from '@/components/form/type'
import { Form, Modal } from '@/components'
import { Regs } from '@/utils/check'
import { Input } from 'antd'
interface IProps {
  form: FormInstanceType
  visible: boolean
  onClose: () => void
  onFinish: (v: any) => void
  editId?: number
  confirmLoading?: boolean
}
const AddForm: React.FC<IProps> = ({ form, onFinish, onClose, visible, editId, confirmLoading }) => {
  return (
    <Modal
      open={visible}
      onCancel={onClose}
      onOk={() => form.submit()}
      width={600}
      title={editId ? '编辑关闭类型' : '新增关闭类型'}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={onFinish}
        layout={{ labelCol: { span: 4 }, wrapperCol: { span: 18 } }}
      >
        <Form.Item
          name="typeName"
          label="关闭类型"
          rules={[
            { required: true, message: '请输入关闭类型' },
            { pattern: Regs.cnEnNum, message: '仅限中英文及数字' },
            { max: 30, message: '最长30个字符' },
          ]}
        >
          <Input autoComplete="off" placeholder="请输入关闭类型" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddForm
