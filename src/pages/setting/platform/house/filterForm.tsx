/*
 * @Author: linqibin
 * @Date: 2021-12-28 11:29:35
 * @LastEditors: liuyue
 * @LastEditTime: 2022-08-18 09:01:34
 * @Description: 房屋数据-查询表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback } from 'react'
import { Form } from '@/components'
import { Select } from 'antd'
import { useApi } from '@/hooks'
import type { FormInstanceType } from '@/components/form/type'
import { useTranslation } from 'react-i18next'
const FilterForm: React.FC<{
  form: FormInstanceType
  projectOptions: OptionsType[]
}> = ({ form, projectOptions }) => {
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
    <Form form={form} width="100%" layoutMode="inline">
      <Form.Item name="projectId">
        <Select
          placeholder={t('$选择项目$')}
          style={{
            width: 130,
          }}
          allowClear
          showSearch
          optionFilterProp="children"
          onChange={onProjectChange}
        >
          {projectOptions?.map((item) => (
            <Select.Option key={item.value} value={item.value}>
              {item.label}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>
      <Form.Item name="buildingId">
        <Select
          placeholder={t('$选择楼栋$')}
          style={{
            width: 130,
          }}
          allowClear
          showSearch
          optionFilterProp="children"
          onChange={onBuildingChange}
        >
          {buildingOptions?.map((item) => (
            <Select.Option key={item.value} value={item.value}>
              {item.label}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>
      <Form.Item name="houseId">
        <Select
          placeholder={t('$选择房屋$')}
          style={{
            width: 130,
          }}
          allowClear
        >
          {houseOptions?.map((item) => (
            <Select.Option key={item.value} value={item.value}>
              {item.label}
            </Select.Option>
          ))}
        </Select>
      </Form.Item>
      {/* <Form.Item name="searchKey">
        <Query placeholder="请输入房屋编号" style={{ width: 180 }} />
       </Form.Item> */}
    </Form>
  )
}
export default FilterForm
