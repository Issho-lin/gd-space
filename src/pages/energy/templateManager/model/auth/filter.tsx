import { FormInstanceType } from '@/components/form/type'
import { Button, Form } from '@components'
import { Input } from 'antd'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
  onReset?: () => void
}
const FilterForm: React.FC<IP> = ({ form, onSearch, onReset }) => {
  return (
    <Form layoutMode="inline" form={form}>
      <Form.Item name="searchKey">
        <Input placeholder="请输入用户名称" style={{ width: 220 }} autoComplete="off" />
      </Form.Item>
      <Button type="primary" icon="search" onClick={onSearch}>
        搜索
      </Button>
      <Button onClick={onReset}>重置</Button>
    </Form>
  )
}
export default FilterForm
