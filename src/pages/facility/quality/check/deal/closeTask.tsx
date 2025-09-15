import { closeOptions } from '../const'
import { Form } from '@/components'
import { Radio, Input } from 'antd'
const CloseTask: React.FC = () => {
  return (
    <>
      <Form.Item label="关闭原因" name="closeReason" rules={[{ required: true }]}>
        <Radio.Group options={closeOptions} />
      </Form.Item>
      <Form.Item name="closeDesc">
        <Input.TextArea rows={4} placeholder="请填写原因" maxLength={200} showCount />
      </Form.Item>
    </>
  )
}
export default CloseTask
