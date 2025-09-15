import { Button, Form } from '@/components'
import type { FormInstance } from 'antd'
import { Input } from 'antd'

interface IP {
  form: FormInstance
  onSearch?: () => void
}

const SearchForm: React.FC<IP> = ({ form, onSearch }) => {
  return (
    <>
      <Form form={form} layoutMode="inline">
        <Form.Item name="title">
          <Input placeholder="文档编号/文档名称" style={{ width: 220 }} maxLength={30} />
        </Form.Item>
      </Form>
      <Button type="primary" icon="search" onClick={onSearch}>
        搜索
      </Button>
    </>
  )
}
export default SearchForm
