import { Form, UploadPicture } from '@/components'
import { Input, Space, Select } from 'antd'
import { CheckTaskUploadUrl } from '@/api/facility/quality/check'
import { Regs } from '@/utils/check'
interface IProps {
  staffList: any[]
}
const FollowTask: React.FC<IProps> = ({ staffList }) => {
  return (
    <>
      <Form.Item
        label="跟进人"
        name="followUp"
        rules={[{ required: true, message: '请选择跟进人' }]}
      >
        <Select
          fieldNames={{ label: 'employeeName', value: 'employeeId' }}
          labelInValue
          options={staffList}
          placeholder="请选择跟进人"
        />
      </Form.Item>
      <Form.Item
        label="备注"
        name="remark"
        rules={[
          { required: true, message: '请输入事件描述' },
          { max: 1000, message: '不超过1000个字符' },
          { pattern: Regs.charCn, message: '不能有空格及特殊字符' },
        ]}
      >
        <Input.TextArea rows={4} placeholder="请输入事件描述" maxLength={1000} showCount />
      </Form.Item>
      <Form.Item label="图片">
        <Space direction="vertical">
          <span>目前支持的文件类型为jpg、png，限制上传6张</span>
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
export default FollowTask
