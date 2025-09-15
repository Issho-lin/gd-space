import { Button, Form, Select } from '@/components'
import { useApi } from '@/hooks'
import type { FormInstance } from 'antd'
import { useEffect } from 'react'

interface IP {
  form: FormInstance
  onSearch: (params: any) => void
  onReset: () => void
}

const SearchForm: React.FC<IP> = ({ form, onSearch, onReset }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const {
    StashOverview: { useStashListByProjects },
  } = useApi('Facility')
  const { storehouseOpts, getStorehouseListByProjectIds } = useStashListByProjects()

  const onChangeProject = (v: number[]) => {
    form.setFieldsValue({
      storehouseId: undefined,
    })
    getStorehouseListByProjectIds({
      projectIds: v,
    })
    onSearch?.({
      projectIds: v,
    })
  }

  const onChangeStore = (v: number[]) => {
    const projectIds = form.getFieldValue('projectIds')
    onSearch?.({
      projectIds,
      storehouseIds: v,
    })
  }

  const handleReset = () => {
    form.resetFields()
    onReset?.()
  }

  return (
    <Form layoutMode="inline" form={form}>
      <Form.Item name="projectIds">
        <Select
          options={projectOptions}
          placeholder="选择项目"
          style={{ width: 220 }}
          onChange={onChangeProject}
          mode="multiple"
          maxTagCount={1}
        />
      </Form.Item>
      <Form.Item name="storehouseIds">
        <Select
          style={{ width: 220 }}
          placeholder="选择仓库"
          mode="multiple"
          maxTagCount={1}
          onChange={onChangeStore}
          options={storehouseOpts}
        />
      </Form.Item>
      <Button onClick={handleReset}>重置</Button>
    </Form>
  )
}
export default SearchForm
