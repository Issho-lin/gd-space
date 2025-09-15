import type { FormInstanceType } from '@/components/form/type'
import { Button, ButtonSeries, Form, Select } from '@/components'
import { Input, Cascader } from 'antd'
interface IProps {
  form: FormInstanceType
  onSearch?: () => void
  placeholder: string
  projectOptions: OptionsType[]
  loadData: (options: any) => void
  options: any[]
}
const SearchForm: React.FC<IProps> = ({
  onSearch,
  form,
  placeholder,
  projectOptions,
  loadData,
  options,
}) => {
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <Form layoutMode="inline" form={form}>
      <Form.Item name="stdDetail">
        <Input autoComplete="off" allowClear placeholder={placeholder} style={{ width: 220 }} />
      </Form.Item>
      <Form.Item name="projectId">
        <Select placeholder="请选择项目" options={projectOptions} style={{ width: 220 }} />
      </Form.Item>
      <Form.Item name="categoryId">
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
