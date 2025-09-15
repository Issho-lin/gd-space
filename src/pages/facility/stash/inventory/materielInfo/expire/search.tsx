import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstance } from 'antd'
import { Input, DatePicker } from 'antd'
interface IP {
  form: FormInstance
  onSearch: () => void
  onReset: () => void
}

const SearchForm: React.FC<IP> = ({ form, onSearch, onReset }) => {
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="searchValue">
          <Input placeholder="输入物料名称/编号" autoComplete="off" style={{ width: 200 }} />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker placeholder={['开始时间', '结束时间']} style={{ width: 280 }} />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" onClick={onSearch}>
          查询
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default SearchForm
