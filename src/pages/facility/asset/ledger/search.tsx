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
        <Form.Item name="searchValue">
          <Input placeholder="输入设备资产名称/编号查询" style={{ width: 220 }} />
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
