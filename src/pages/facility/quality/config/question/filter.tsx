import type { FormInstanceType } from '@/components/form/type'
import { Button, Form } from '@/components'
import { Input } from 'antd'
interface IProps {
  form: FormInstanceType
  onSearch?: () => void
}
const FilterForm: React.FC<IProps> = ({ form, onSearch }) => {
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="classificationName">
          <Input placeholder="输入问题分类名称" style={{ width: 220 }} autoComplete="off" />
        </Form.Item>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
      </Form>
    </>
  )
}
export default FilterForm
