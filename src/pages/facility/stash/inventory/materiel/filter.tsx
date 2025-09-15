/*
 * @Author: liuyue
 * @Date:   2023-06-26 17:24:06
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-21 09:01:02
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { Input, Select, TreeSelect } from 'antd'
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

  const {
    StashClassify: { useStashClassifyApi },
  } = useApi('Facility')
  const { stashClassifyTree, getStashClassifyTree } = useStashClassifyApi()

  useEffect(() => {
    getStashClassifyTree({})
  }, [getStashClassifyTree])

  const {
    StashManage: { useStashListByProject },
  } = useApi('Facility')
  const { stashList, fetchStashListByProject } = useStashListByProject()

  useEffect(() => {
    if (!projectId) return
    fetchStashListByProject({ projectId: projectId })
  }, [fetchStashListByProject, projectId])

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
            style={{ width: 170 }}
            options={projectOptions}
            value={projectId}
            onChange={(value) => {
              setProjectId(value)
              form.setFieldsValue({ storehouseId: undefined })
            }}
          />
        </Form.Item>
        <Form.Item name="storehouseId">
          <Select placeholder="请选择仓库" style={{ width: 170 }}>
            {stashList.map((item) => (
              <Select.Option key={item.id} value={item.id}>
                {item.storehouseName}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
        <Form.Item name="classificationId">
          <TreeSelect
            showSearch
            style={{ width: 180 }}
            placeholder="请选择物料分类"
            dropdownStyle={{ maxHeight: 400, overflow: 'auto' }}
            allowClear
            treeDefaultExpandAll
            treeData={stashClassifyTree as any[]}
            fieldNames={{ label: 'classificationName', value: 'id' }}
          />
        </Form.Item>
        <Form.Item name="searchValue">
          <Input placeholder="输入物料名称或编码查询" style={{ width: 200 }} />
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
