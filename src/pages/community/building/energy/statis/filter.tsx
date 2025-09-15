/*
 * @Author: linqibin
 * @Date: 2022-04-28 14:35:23
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:34:13
 * @Description: 查询表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Title, Form, FuncButton, Button, Select } from '@/components'
import { DatePicker, Radio } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { DurationRadioOptions } from './const'
import dayjs from 'dayjs'
import { useApi } from '@/hooks'
import styles from './filter.module.less'
import type { RadioChangeEvent } from 'antd'
import type { FormInstanceType } from '@/components/form/type'
// const moment = require('moment')

type PropsType = {
  form: FormInstanceType
  onSearch?: () => void
  exportTable: any
}

export const DurationRadio: React.FC<{
  onChange?: (e: RadioChangeEvent) => void
  value?: any
}> = ({ onChange, value }) => {
  return (
    <Radio.Group
      className={styles['duration-radio-group']}
      options={DurationRadioOptions}
      optionType="button"
      onChange={onChange}
      value={value}
    />
  )
}

const FilterForm: React.FC<PropsType> = ({ form, onSearch, exportTable }) => {
  // const { useFetchProjectOptionsApi } = useApi('Common')
  // const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { useBuildingShowManufactureApi } = useApi('BuildingConfig')
  const { fetchShowManufacture, projectOptions } = useBuildingShowManufactureApi()

  const [radio, setRadio] = useState(3)

  const format = useMemo(() => {
    return radio === 3 ? 'YYYY年MM月DD日' : radio === 2 ? 'YYYY年MM月' : 'YYYY年'
  }, [radio])

  const onRadioChange = useCallback(({ target: { value } }: RadioChangeEvent) => {
    setRadio(value)
  }, [])

  useEffect(() => {
    fetchShowManufacture()
  }, [fetchShowManufacture])

  useEffect(() => {
    onSearch?.()
  }, [form, onSearch, projectOptions])

  const disabledDate = useCallback((current) => {
    // Can not select days before today and today
    return current && current > dayjs().endOf('day')
  }, [])

  return (
    <Title>
      <Form layoutMode="inline" form={form}>
        <Form.Item name="projectId">
          <Select options={projectOptions} style={{ width: 160 }} placeholder="选择项目" />
        </Form.Item>
        <Form.Item name="type" initialValue={3}>
          <DurationRadio onChange={onRadioChange} />
        </Form.Item>
        <Form.Item name="date" initialValue={dayjs()}>
          <DatePicker
            picker={radio === 3 ? 'date' : radio === 2 ? 'month' : 'year'}
            format={format}
            style={{ width: 160 }}
            disabledDate={disabledDate}
            allowClear={false}
          />
        </Form.Item>
      </Form>
      <FuncButton
        code={['export']}
        onClick={exportTable}
        render={{
          export: (
            <Button
              type="primary"
              onClick={exportTable}
              disabled={!form.getFieldValue('projectId')}
              icon="export"
            >
              导出
            </Button>
          ),
        }}
      >
        <Button
          type="primary"
          onClick={onSearch}
          disabled={!form.getFieldValue('projectId')}
          icon="search"
        >
          查询
        </Button>
      </FuncButton>
    </Title>
  )
}
export default FilterForm
