/*
 * @Author: linqibin
 * @Date: 2023-01-09 16:34:59
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-09 16:38:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useCallback } from 'react'
import { useApi } from '@/hooks'
import { CarportStatusOpt } from './const'

interface IP {
  form: FormInstanceType
  onSearch?: () => void
  projectOptions: OptionsType[]
}

const FilterForm: React.FC<IP> = ({ form, onSearch, projectOptions }) => {
  const {
    Carport: { useParkingApi },
  } = useApi('Integration')
  const { fetchParkingOpt, setParkingOpt, parkingOpt } = useParkingApi()

  const onChangeProj = useCallback(
    (v) => {
      form.setFieldsValue({ parkId: undefined })
      if (!v) {
        setParkingOpt([])
        return
      }
      fetchParkingOpt({ projectId: v })
    },
    [fetchParkingOpt, form, setParkingOpt],
  )

  return (
    <>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select
            options={projectOptions}
            placeholder="请选择项目"
            onChange={onChangeProj}
            style={{ width: 160 }}
            allowClear
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item name="parkId">
          <Select
            options={parkingOpt}
            placeholder="请选择车场"
            style={{ width: 160 }}
            allowClear
            showSearch
            optionFilterProp="label"
          />
        </Form.Item>
        <Form.Item name="parkingPlaceStatus">
          <Select
            options={CarportStatusOpt}
            placeholder="请选择车位状态"
            style={{ width: 160 }}
            allowClear
          />
        </Form.Item>
      </Form>
      <Button type="primary" icon="search" onClick={onSearch}>
        搜索
      </Button>
    </>
  )
}
export default FilterForm
