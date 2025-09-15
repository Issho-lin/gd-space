import { Form } from '@/components'
import { Regs } from '@/utils/check'
import { Input, DatePicker } from 'antd'
import dayjs from 'dayjs'
// const moment = require('moment')
const DelayTask: React.FC = () => {
  return (
    <>
      <Form.Item
        label="延期原因"
        name="rectifyDelayReason"
        rules={[
          { required: true, message: '请输入延期原因' },
          { max: 200, message: '不超过200个字符' },
          { pattern: Regs.charCn, message: '不能有空格及特殊字符' },
        ]}
      >
        <Input.TextArea rows={4} placeholder="请输入事件描述" maxLength={200} showCount />
      </Form.Item>
      <Form.Item label="截止日期" name="rectifyEndDateOld">
        <DatePicker format="YYYY年MM月DD日" disabled />
      </Form.Item>
      <Form.Item
        label="延期日期"
        name="rectifyDelayDate"
        rules={[{ required: true, message: '请选择延期日期' }]}
      >
        <DatePicker format="YYYY年MM月DD日" disabledDate={(cur) => cur < dayjs().startOf('day')} />
      </Form.Item>
    </>
  )
}
export default DelayTask
