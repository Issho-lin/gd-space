import type { FormInstanceType } from '@/components/form/type'
import { Button, Form, Select } from '@/components'
import { Input } from 'antd'
interface IProps {
  form: FormInstanceType
  onSearch?: () => void
  onReset?: () => void
  energyOptions?: any[]
}
const Filter: React.FC<IProps> = ({ form, onSearch, energyOptions, onReset }) => {
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="energyTypeId">
          <Select options={energyOptions} placeholder="请选择能源类型" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="请输入时段名称" style={{ width: 220 }} autoComplete="off" />
        </Form.Item>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={onReset}>重置</Button>
      </Form>
    </>
  )
}
export default Filter
