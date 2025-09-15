/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:24:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-13 14:10:52
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { alarmLevelOptions, alarmOptions } from '@/pages/operate/alarmCenter/list/const'
import { Input } from 'antd'
import { useEffect } from 'react'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
}
const SearchForm: React.FC<IP> = ({ form, onSearch }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }

  useEffect(() => {
    if (projectOptions?.length === 1) {
      form.setFieldsValue({
        projectIds: projectOptions[0].value,
      })

      onSearch?.()
    }
  }, [form, onSearch, projectOptions])

  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectIds">
          <Select
            options={projectOptions}
            placeholder="请选择项目"
            style={{ width: 180 }}
            allowClear
          />
        </Form.Item>
        <Form.Item name="alarmLevel">
          <Select
            options={alarmLevelOptions}
            placeholder="请选择告警等级"
            style={{ width: 180 }}
            allowClear
          />
        </Form.Item>
        <Form.Item name="status">
          <Select
            options={alarmOptions}
            placeholder="请选择消警状态"
            style={{ width: 180 }}
            allowClear
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="输入设备名称/编号" style={{ width: 190 }} autoComplete="off" />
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
export default SearchForm
