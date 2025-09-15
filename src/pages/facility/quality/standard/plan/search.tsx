import type { FormInstanceType } from '@/components/form/type'
import { Input } from 'antd'
import { Button, ButtonSeries, Form, Select } from '@/components'
import { useApi } from '@/hooks'
import { useEffect } from 'react'
interface IProps {
  form: FormInstanceType
  onSearch?: () => void
}
const SearchForm: React.FC<IProps> = ({ onSearch, form }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }
  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="searchKey">
          <Input autoComplete="off" placeholder="请输入计划名称/核查人" style={{ width: 190 }} />
        </Form.Item>
        <Form.Item name="projectId">
          <Select
            options={projectOptions}
            placeholder="选择项目名称"
            style={{ width: 220 }}
            allowClear={false}
          />
        </Form.Item>
        <ButtonSeries>
          <Button type="primary" icon="search" onClick={onSearch}>
            搜索
          </Button>
          <Button onClick={handleReset}>重置</Button>
        </ButtonSeries>
      </Form>
    </>
  )
}
export default SearchForm
