/*
 * @Author: linqibin
 * @Date: 2022-12-21 11:46:00
 * @LastEditors: GEMDALE\linqibin linqibin@gemdale.com
 * @LastEditTime: 2022-12-29 11:20:22
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Form, Select } from '@/components'
import { Input } from 'antd'
import { useApi } from '@/hooks'
import { useCallback, useEffect } from 'react'
import { DeviceStatus } from './const'
import type { FormInstance } from 'antd'

interface IP {
  onSearch?: () => void
  onReset?: () => void
  form: FormInstance
}

const FilterForm: React.FC<IP> = ({ onReset, onSearch, form }) => {
  const { useFireProjectApi } = useApi('FireConfig')
  const { fetchFireProjectOpt, fireProjectOpt } = useFireProjectApi()

  useEffect(() => {
    fetchFireProjectOpt()
  }, [fetchFireProjectOpt])

  useEffect(() => {
    if (!fireProjectOpt.length) {
      return
    }
    const cur = fireProjectOpt[0]
    form.setFieldsValue({
      projectId: cur.value,
    })
    onSearch?.()
  }, [fireProjectOpt, form, onSearch])

  const handleReset = useCallback(() => {
    if (!fireProjectOpt.length) {
      form.resetFields()
      return
    }
    const cur = fireProjectOpt[0]
    form.setFieldsValue({
      projectId: cur.value,
      devStatus: undefined,
      searchKey: undefined,
    })
    onReset?.()
  }, [fireProjectOpt, form, onReset])
  return (
    <>
      <Form form={form} layoutMode="inline">
        <Form.Item name="projectId">
          <Select options={fireProjectOpt} placeholder="请选择项目" style={{ width: 180 }} />
        </Form.Item>
        <Form.Item name="devStatus">
          <Select
            options={DeviceStatus}
            placeholder="请选择设备状态"
            style={{ width: 180 }}
            allowClear
          />
        </Form.Item>
        <Form.Item name="searchKey">
          <Input placeholder="输入设备名称/设备编号" style={{ width: 180 }} maxLength={50} />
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
