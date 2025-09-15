import { Button, ButtonSeries } from '@components'
import { DatePicker, Form, Input } from 'antd'

interface IProps {
  form: any
  onSearch: () => void
}
const SearchForm: React.FC<IProps> = ({ form, onSearch }) => {
  const onReset = () => {
    form.resetFields()
    onSearch()
  }
  return (
    <>
      <Form form={form} layout="inline">
        <Form.Item name="planName">
          <Input placeholder="输入计划名称" style={{ width: 220 }} />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker style={{ width: 280 }} />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default SearchForm
