import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input } from 'antd'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
}

const SearchForm: React.FC<IP> = ({ form, onSearch }) => {
  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form layoutMode="inline" form={form}>
        {/* <Form.Item name="projectId">
          <Select options={[]} style={{ width: 160 }} />
        </Form.Item> */}
        <Form.Item name="searchKey">
          <Input placeholder="输入场景名称查询" style={{ width: 220 }} />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default SearchForm
