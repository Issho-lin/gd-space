import { Button, Form } from '@/components'
import type { FormInstance } from 'antd'
import { Input } from 'antd'

interface IP {
  onSearch?: () => void
  onReset?: () => void
  form: FormInstance
}

const SearchForm: React.FC<IP> = ({ onSearch, form, onReset }) => {
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="searchKey">
          <Input placeholder="输入物料名称/编号" style={{ width: 220 }} />
        </Form.Item>
      </Form>
      <Button type="primary" icon="search" onClick={onSearch}>
        搜索
      </Button>
      <Button onClick={onReset}>重置</Button>
    </>
  )
}
export default SearchForm
