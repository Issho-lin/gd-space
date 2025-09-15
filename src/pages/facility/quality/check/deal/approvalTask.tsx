import { Form } from '@/components'
import { Radio, Input } from 'antd'
const ApprovalTask: React.FC = () => {
  return (
    <>
      <Form.Item label="审核结果" name="isQualified">
        <Radio.Group>
          <Radio value={1}>合格</Radio>
          <Radio value={0}>不合格</Radio>
        </Radio.Group>
      </Form.Item>
      <Form.Item label="备注" name="remark" rules={[{ max: 200, message: '不超过200个字符' }]}>
        <Input.TextArea rows={4} placeholder="请输入备注" maxLength={200} showCount />
      </Form.Item>
    </>
  )
}
export default ApprovalTask
