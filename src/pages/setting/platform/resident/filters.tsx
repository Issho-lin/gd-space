/*
 * @Author: linqibin
 * @Date: 2022-08-17 17:32:19
 * @LastEditors: liuyue
 * @LastEditTime: 2022-08-23 10:09:59
 * @Description: 查询表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Form, Query, Select } from '@/components'
import { useApi } from '@/hooks'
import { useCallback } from 'react'
import type { FormInstanceType } from '@/components/form/type'
import { useTranslation } from 'react-i18next'
const FilterForm: React.FC<{
  projectOptions: OptionsType[]
  form: FormInstanceType
}> = ({ projectOptions, form }) => {
  const { t } = useTranslation('platform')
  const { useFetchBuildingOptionsApi, useFetchHouseOptionsApi } = useApi('Common')
  const { fetchBuildingOptions, buildingOptions, setBuildingOptions } = useFetchBuildingOptionsApi()
  const { fetchHouseOptions, houseOptions, setHouseOptions } = useFetchHouseOptionsApi()
  const onProjectChange = useCallback(
    (v) => {
      if (v) {
        fetchBuildingOptions({
          projectId: v,
        })
      } else {
        setBuildingOptions([])
      }
      setHouseOptions([])
      form.setFieldsValue({
        buildingId: undefined,
        houseId: undefined,
      })
    },
    [fetchBuildingOptions, form, setBuildingOptions, setHouseOptions],
  )
  const onBuildingChange = useCallback(
    (v) => {
      if (v) {
        fetchHouseOptions({
          buildingId: v,
        })
      } else {
        setHouseOptions([])
      }
      form.setFieldsValue({
        houseId: undefined,
      })
    },
    [fetchHouseOptions, form, setHouseOptions],
  )
  return (
    <Form width="100%" layoutMode="inline" form={form}>
      <Form.Item name="projectId">
        <Select
          options={projectOptions}
          style={{
            width: 120,
          }}
          placeholder={t('$选择项目$')}
          allowClear
          showSearch
          optionFilterProp="label"
          onChange={onProjectChange}
        />
      </Form.Item>
      <Form.Item name="buildingId">
        <Select
          placeholder={t('$选择楼栋$')}
          style={{
            width: 110,
          }}
          allowClear
          showSearch
          optionFilterProp="label"
          options={buildingOptions}
          onChange={onBuildingChange}
        />
      </Form.Item>
      <Form.Item name="houseId">
        <Select
          placeholder={t('$选择房屋$')}
          style={{
            width: 110,
          }}
          allowClear
          showSearch
          optionFilterProp="label"
          options={houseOptions}
        />
      </Form.Item>
      <Form.Item name="searchKey">
        <Query
          placeholder={t('$请输入手机号、姓名$')}
          style={{
            width: 220,
          }}
        />
      </Form.Item>
    </Form>
  )
}
export default FilterForm
