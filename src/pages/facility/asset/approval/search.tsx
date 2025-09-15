import { Button, Form } from '@/components'
import type { FormInstance } from 'antd'
import { Input } from 'antd'

interface IP {
  onSearch?: () => void
  form?: FormInstance
  onReset?: () => void
}

const SearchForm: React.FC<IP> = ({ onSearch, form, onReset }) => {
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="queryParam">
          <Input placeholder="输入资产名称或编号查询" style={{ width: 220 }} />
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
