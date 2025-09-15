import { Button, Form, Modal } from '@/components'
import Text from '@/pages/integration/common/text'
import type { FormInstance } from 'antd'
import { Input } from 'antd'

interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
}

export const ReportData: React.FC<IP> = ({ visible, onCancel, form }) => {
  return (
    <Modal
      visible={visible}
      title="上报详情"
      onCancel={onCancel}
      footer={<Button onClick={onCancel}>关闭</Button>}
    >
      <Form form={form} layout={{ labelCol: { span: 5 }, wrapperCol: { span: 17 } }}>
        <Form.Item label="上报时间" name="reportTime">
          <Text />
        </Form.Item>
        <Form.Item label="上报数据" name="data">
          <Input.TextArea rows={8} readOnly />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export const ModelData: React.FC<IP> = ({ visible, onCancel, form }) => {
  return (
    <Modal
      open={visible}
      title="物模型"
      onCancel={onCancel}
      footer={<Button onClick={onCancel}>关闭</Button>}
    >
      <Form form={form} layout={{ labelCol: { span: 0 }, wrapperCol: { span: 24 } }}>
        <Form.Item name="modelData">
          <Input.TextArea rows={10} readOnly />
        </Form.Item>
      </Form>
    </Modal>
  )
}
