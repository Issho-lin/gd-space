import type { FormInstanceType } from '@/components/form/type'
import { Button, ButtonSeries, Form } from '@/components'
import { Input, Cascader } from 'antd'
interface IProps {
  form: FormInstanceType
  onSearch?: () => void
  loadData: (options: any) => void
  options: any[]
}
const SearchForm: React.FC<IProps> = ({ onSearch, form, loadData, options }) => {
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <Form layoutMode="inline" form={form}>
      <Form.Item name="stdName">
        <Input
          autoComplete="off"
          allowClear
          placeholder="请输入检查项名称"
          style={{ width: 220 }}
        />
      </Form.Item>
      <Form.Item name="inspectionObjectId">
        <Cascader
          allowClear
          options={options}
          placeholder="请选择空间"
          loadData={loadData}
          style={{ width: 220 }}
        />
      </Form.Item>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={handleReset}>重置</Button>
      </ButtonSeries>
    </Form>
  )
}
export default SearchForm
