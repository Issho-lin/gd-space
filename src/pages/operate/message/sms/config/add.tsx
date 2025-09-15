import { Form, Modal } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input, Radio, Switch } from 'antd'
import { SMS_PROVIDER_OPTIONS } from '../const'

interface IProps {
  id?: number
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  onFinish?: (values: any) => void
  confirmLoading?: boolean
}

const AddOperator: React.FC<IProps> = ({ visible, onCancel, form, onFinish, id, confirmLoading }) => {
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={!!id ? '编辑运营商' : '添加运营商'}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 16 } }}
        onFinish={onFinish}
      >
        <Form.Item label="类型" name="type" rules={[{ required: true }]}>
          <Radio.Group>
            {SMS_PROVIDER_OPTIONS.map((item) => (
              <Radio key={item.value} value={item.value}>
                {item.label}
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>
        <Form.Item label="账号名称" name="name" rules={[{ required: true }]}>
          <Input autoComplete="off" />
        </Form.Item>
        {/* <Form.Item label="国家区号" name="smsCode">
          <Select options={[]} />
        </Form.Item> */}
        <Form.Item label="app_key" name="appKey" rules={[{ required: true }]}>
          <Input autoComplete="off" />
        </Form.Item>
        <Form.Item label="app_secret" name="appSecret" rules={[{ required: true }]}>
          <Input autoComplete="off" />
        </Form.Item>
        <Form.Item label="描述" name="remark">
          <Input autoComplete="off" />
        </Form.Item>
        <Form.Item label="签名" name="signature">
          <Input.TextArea rows={4} />
        </Form.Item>
        <Form.Item
          label="是否启用"
          valuePropName="checked"
          name="status"
          rules={[{ required: true }]}
        >
          <Switch />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddOperator
