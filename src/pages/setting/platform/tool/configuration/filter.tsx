/*
 * @Author: liuyue
 * @Date: 2024-11-20 14:11:23
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-17 17:13:46
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@hooks'
import { Input, Select } from 'antd'
import { useEffect, useState } from 'react'

interface IP {
  projectOptions: OptionsType[]
  form: FormInstanceType
  onSearch?: () => void
}
const FilterForm: React.FC<IP> = ({ projectOptions, form, onSearch }) => {
  const [projectId, setProjectId] = useState()
  const { useTemplateAPi } = useApi('Tool')
  const { fetchTemplateByProject, templateByProject } = useTemplateAPi()

  useEffect(() => {
    if (!projectId) return
    fetchTemplateByProject({ projectId: projectId })
  }, [fetchTemplateByProject, projectId])

  const handleReset = () => {
    form.resetFields(['name', 'templateId'])
    form.setFieldsValue({ projectId: projectOptions?.[0]?.value })
    fetchTemplateByProject({ projectId: projectOptions?.[0]?.value })
    onSearch?.()
  }

  useEffect(() => {
    if (!form.getFieldValue('projectId')) {
      form.setFieldsValue({ projectId: projectOptions?.[0]?.value })
      fetchTemplateByProject({ projectId: projectOptions?.[0]?.value })
      onSearch?.()
    }
  }, [form, onSearch, projectOptions])

  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            options={projectOptions}
            placeholder="选择项目"
            style={{ width: 160 }}
            showSearch
            optionFilterProp="label"
            value={projectId}
            onChange={(v) => {
              setProjectId(v)
              form.resetFields(['templateId'])
            }}
          />
        </Form.Item>
        <Form.Item name="name">
          <Input
            placeholder={'请输入组态名称'}
            style={{
              width: 260,
            }}
          />
        </Form.Item>

        <Form.Item name="templateId">
          <Select
            options={templateByProject}
            placeholder={'请选择数据模板'}
            style={{
              width: 260,
            }}
            allowClear={true}
          />
        </Form.Item>
      </Form>
      <ButtonSeries>
        <Button type="primary" icon="search" onClick={onSearch}>
          搜索{' '}
        </Button>
        <Button onClick={handleReset}>重置</Button>
      </ButtonSeries>
    </>
  )
}
export default FilterForm
