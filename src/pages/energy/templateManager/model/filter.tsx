import { Button, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@hooks'
import { Input } from 'antd'
import { useCallback, useEffect, useMemo } from 'react'
interface IProps {
  form: FormInstanceType
  onSearch?: () => void
  onReset?: () => void
  projectId?: number
}
export interface filterIP {
  searchKey?: string
  energyTypeId?: number
}
const FilterForm: React.FC<IProps> = ({ form, onSearch, onReset, projectId }) => {
  const { useEnergyTypeCfgApi } = useApi('EnergyCfg')
  const { pageData, queryEnergyApi } = useEnergyTypeCfgApi()
  const fetchList = useCallback(() => {
    if (projectId) {
      queryEnergyApi.run({ projectId })
    }
  }, [queryEnergyApi.run, projectId])

  const energyOptions = useMemo(() => {
    return pageData?.map((v) => ({ label: v.typeName, value: v.id }))
  }, [pageData])

  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <Form layoutMode="inline" form={form}>
      <Form.Item<filterIP> name="searchKey">
        <Input placeholder="请输入模型名称" style={{ width: 220 }} autoComplete="off" />
      </Form.Item>
      <Form.Item<filterIP> name="energyTypeId">
        <Select options={energyOptions} placeholder="请选择能源类型" style={{ width: 180 }} />
      </Form.Item>
      <Button type="primary" icon="search" onClick={onSearch}>
        搜索
      </Button>
      <Button onClick={onReset}>重置</Button>
    </Form>
  )
}
export default FilterForm
