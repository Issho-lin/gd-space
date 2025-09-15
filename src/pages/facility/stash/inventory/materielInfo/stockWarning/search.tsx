import { Button, ButtonSeries, Form, Select } from '@/components'
import { useApi } from '@/hooks'
import type { FormInstance } from 'antd'
import { Input } from 'antd'
import { useEffect } from 'react'

interface IP {
  form: FormInstance
  onSearch: () => void
  onReset: () => void
}

const SearchForm: React.FC<IP> = ({ form, onSearch, onReset }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const {
    StashManage: { useStashListByProject },
  } = useApi('Facility')
  const { fetchStashListByProject, stashList } = useStashListByProject()

  useEffect(() => {
    fetchProjectOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onChangeProject = (v: number) => {
    form.setFieldsValue({ storehouseId: undefined })
    if (!v) return
    fetchStashListByProject({
      projectId: v,
    })
  }

  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            options={projectOptions}
            placeholder="选择项目"
            style={{ width: 200 }}
            allowClear
            onChange={onChangeProject}
          />
        </Form.Item>
        <Form.Item name="storehouseId">
          <Select placeholder="选择仓库" style={{ width: 200 }} allowClear>
            {stashList.map((item) => (
              <Select.Option key={item.id} value={item.id}>
                {item.storehouseName}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="searchValue">
          <Input placeholder="输入物料名称/编号" autoComplete="off" style={{ width: 200 }} />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" onClick={onSearch}>
          查询
        </Button>
        <Button onClick={onReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default SearchForm
