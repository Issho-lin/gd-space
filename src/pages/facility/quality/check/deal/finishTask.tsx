import { Form, UploadPicture } from '@/components'
import { Input, InputNumber, Select, Space } from 'antd'
import { CheckTaskUploadUrl } from '@/api/facility/quality/check'
import { Regs } from '@/utils/check'
interface IProps {
  staffList: any[]
}
const FinishTask: React.FC<IProps> = ({ staffList }) => {
  return (
    <>
      <Form.Item label="奖励分值" name="rewardScore">
        <InputNumber max={100} min={0} placeholder="请输入奖励分值" style={{ width: '100%' }} />
      </Form.Item>
      <Form.Item label="被奖励人" name="rewardBy">
        <Select
          fieldNames={{ label: 'employeeName', value: 'employeeId' }}
          labelInValue
          options={staffList}
          placeholder="请选择被奖励人"
        />
      </Form.Item>
      <Form.Item
        label="完成描述"
        name="completeDesc"
        rules={[
          { required: true, message: '请输入完成描述' },
          { max: 1000, message: '不超过1000个字符' },
          { pattern: Regs.charCn, message: '不能有空格及特殊字符' },
        ]}
      >
        <Input.TextArea rows={4} placeholder="请输入完成描述" maxLength={1000} showCount />
      </Form.Item>
      <Form.Item label="图片">
        <Space direction="vertical">
          <span style={{ color: '#757171' }}>
            目前支持的文件类型为jpg、png，限制上传6张，图片限制10M
          </span>
          <Form.Item name="uploadPath" noStyle>
            <UploadPicture
              maxCount={6}
              uploadUrl={CheckTaskUploadUrl}
              accept="image/jpeg,image/jpg,image/png"
            />
          </Form.Item>
        </Space>
      </Form.Item>
    </>
  )
}
export default FinishTask
