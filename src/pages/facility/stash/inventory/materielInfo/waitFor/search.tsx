import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstance } from 'antd'
import { DatePicker } from 'antd'
import { Input } from 'antd'

interface IP {
  form: FormInstance
  onSearch: () => void
  onReset: () => void
  hasProject?: boolean
}

const SearchForm: React.FC<IP> = ({ form, onSearch, onReset }) => {
  return (
    <>
      <Form layoutMode="inline" form={form}>
        {/* {
          hasProject && (
            <Form.Item name="projectId">
              <Project/>
            </Form.Item>
          )
        } */}
        <Form.Item name="searchValue">
          <Input placeholder="物料名称/编码" autoComplete="off" style={{ width: 200 }} />
        </Form.Item>
        <Form.Item name="time">
          <DatePicker.RangePicker placeholder={['开始日期', '结束日期']} style={{ width: 260 }} />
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
