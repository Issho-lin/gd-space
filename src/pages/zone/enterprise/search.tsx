import { Button, ButtonSeries, Select } from '@components'
import { useProjectStore } from '@store/projects'
import type { FormInstance } from 'antd'
import { Form, Input } from 'antd'

interface IProps {
  form: FormInstance
  onSearch?: VoidFunction
}

const SearchForm: React.FC<IProps> = ({ form, onSearch }) => {
  const projectList = useProjectStore((state) => state.projectList)
  const onReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form form={form} layout="inline">
        <Form.Item name="projectId">
          <Select style={{ width: 280 }} placeholder="请选择项目" options={projectList} />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input style={{ width: 280 }} placeholder="请输入企业名称" />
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
