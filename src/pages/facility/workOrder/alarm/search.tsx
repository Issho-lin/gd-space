import { Form, Button } from '@/components'
import { DatePicker, Input } from 'antd'

const SearchForm: React.FC = () => {
  return (
    <>
      <Form layoutMode="inline">
        <Form.Item name="searchKey">
          <Input placeholder="输入工单编号/内容" style={{ width: 220 }} />
        </Form.Item>
        <Form.Item>
          <DatePicker.RangePicker style={{ width: 240 }} />
        </Form.Item>
      </Form>
      <Button type="primary">搜索</Button>
      <Button>重置</Button>
    </>
  )
}
export default SearchForm
