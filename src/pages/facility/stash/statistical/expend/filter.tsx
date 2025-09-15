import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { Input, Select } from 'antd'
import { useEffect, useState } from 'react'
interface IP {
  form: FormInstanceType
  onSearch?: () => void
}
const FilterForm: React.FC<IP> = ({ form, onSearch }) => {
  const [projectId, setProjectId] = useState<number>()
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
        <Form.Item name="projectId">
          <Select
            placeholder="请选择项目"
            style={{ width: 180 }}
            options={projectOptions}
            value={projectId}
            onChange={(value) => {
              setProjectId(value)
              form.setFieldsValue({ storehouseId: undefined })
            }}
          />
        </Form.Item>
        <Form.Item name="searchValue">
          <Input placeholder="物料名称/编号" style={{ width: 180 }} />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索
        </Button>
        <Button onClick={handleReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default FilterForm
