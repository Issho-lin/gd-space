/*
 * @Author: liuyue
 * @Date: 2023-01-06 16:24:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-16 16:03:08
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { DatePicker, Input } from 'antd'
import dayjs from 'dayjs'
import { useCallback, useEffect } from 'react'
import { deviceOptions, deviceTypeOptions } from './const'

const FilterForm: React.FC<{
  form: FormInstanceType
  onSearch?: () => void
}> = ({ form, onSearch }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const handleReset = () => {
    form.resetFields()
    onSearch?.()
  }

  const disabledDate = useCallback((cur) => {
    return cur && dayjs().isBefore(cur)
  }, [])

  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select options={projectOptions} placeholder="请选择项目" style={{ width: 120 }} />
        </Form.Item>
        <Form.Item name="typeCode">
          <Select options={deviceTypeOptions} placeholder="请选择表" style={{ width: 120 }} />
        </Form.Item>
        <Form.Item name="deviceId">
          <Input placeholder="请输入设备编号" style={{ width: 130 }} />
        </Form.Item>
        <Form.Item name="deviceStatus">
          <Select options={deviceOptions} placeholder="请选择设备状态" style={{ width: 140 }} />
        </Form.Item>
        <Form.Item name="timeRange" initialValue={[dayjs(), dayjs()]}>
          <DatePicker.RangePicker
            style={{ width: 220 }}
            placeholder={['开始时间', '截止时间']}
            allowClear={false}
            disabledDate={disabledDate}
          />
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
