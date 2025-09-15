import { Button, Form } from '@/components'
import type { FormInstance } from 'antd'
import { Input } from 'antd'

interface IP {
  onSearch?: () => void
  form: FormInstance
}

const SearchForm: React.FC<IP> = ({ onSearch, form }) => {
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="searchKey">
          <Input placeholder="输入设备资产分类" style={{ width: 220 }} />
        </Form.Item>
      </Form>
      <Button type="primary" icon="search" onClick={onSearch}>
        搜索
      </Button>
    </>
  )
}
export default SearchForm
