/*
 * @Author: liuyue
 * @Date: 2023-02-14 16:10:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-16 11:32:55
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import { Input, TreeSelect } from 'antd'
import { useApi } from '@/hooks'
import { useEffect } from 'react'
import type { FormInstance } from 'antd'

interface IP {
  onSearch?: () => void
  form: FormInstance
  mediaTypeTree: any
}

const FilterForm: React.FC<IP> = ({ onSearch, form, mediaTypeTree }) => {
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
      <Form form={form} layoutMode="inline">
        <Form.Item name="projectId">
          <Select options={projectOptions} placeholder="请选择项目" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="mediaType">
          <TreeSelect
            showSearch
            style={{ width: 180 }}
            dropdownStyle={{ maxHeight: 400, overflow: 'auto' }}
            placeholder="请选择媒体分类"
            allowClear
            treeDefaultExpandAll
            fieldNames={{ value: 'key', label: 'title' }}
            labelInValue
            treeData={mediaTypeTree}
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="输入媒体名称" style={{ width: 180 }} maxLength={50} />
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
