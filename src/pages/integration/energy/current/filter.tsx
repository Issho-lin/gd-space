/*
 * @Author: liuyue
 * @Date: 2023-02-14 16:10:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-16 15:54:51
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import { Input } from 'antd'
import { useApi } from '@/hooks'
import { useEffect } from 'react'
import type { FormInstance } from 'antd'
import { deviceTypeOptions } from './const'

interface IP {
  onSearch?: () => void
  form: FormInstance
}

const FilterForm: React.FC<IP> = ({ onSearch, form }) => {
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
        <Form.Item name="typeCode">
          <Select options={deviceTypeOptions} placeholder="请选择表" style={{ width: 120 }} />
        </Form.Item>
        <Form.Item name="deviceId">
          <Input placeholder="输入设备编号" style={{ width: 180 }} maxLength={50} />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="输入用户姓名/编号查询" style={{ width: 180 }} maxLength={50} />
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
