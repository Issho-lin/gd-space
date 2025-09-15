/*
 * @Author: linqibin
 * @Date: 2024-06-14 10:14:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-27 14:37:58
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Select } from '@components'
import { useApi } from '@hooks'
import type { FormInstance } from 'antd'
import { DatePicker, Form, Row, TreeSelect } from 'antd'
import { useCallback, useEffect, useRef, useState } from 'react'
import { DATE_TYPE_OPTIONS } from './const'
import dayjs from 'dayjs'

interface IProps {
  form: FormInstance
  onSearch?: (subItem: any) => void
}

const SearchForm: React.FC<IProps> = ({ form, onSearch }) => {
  const [dayType, setDayType] = useState('day')

  useEffect(() => {
    if (dayType === 'day') {
      form.setFieldValue('dateTime', [dayjs().subtract(7, 'day'), dayjs().subtract(1, 'day')])
    } else if (dayType === 'month') {
      form.setFieldValue('dateTime', [dayjs().startOf('month'), dayjs().endOf('month')])
    } else if (dayType === 'year') {
      form.setFieldValue('dateTime', [dayjs().startOf('year'), dayjs().endOf('year')])
    }
  }, [dayType, form])

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  const [projectId, setProjectId] = useState<number>()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const { useEnergyTypeList, useEnergyModelApi } = useApi('EnergyQuota')
  const { energyTypeList } = useEnergyTypeList(projectId)
  const { getModelList, modelList, getModelSubItemTree, subItemTree } = useEnergyModelApi()

  const [energyTypeId, setEnergyTypeId] = useState<number>()
  const subItem = useRef<any>()
  const unit = useRef<string>('')

  useEffect(() => {
    if (projectId && energyTypeId) {
      getModelList({ projectId, energyTypeId, modelStatus: 1 })
    }
  }, [energyTypeId, getModelList, projectId])

  const [modelId, setModelId] = useState<number>()

  useEffect(() => {
    if (modelId) {
      getModelSubItemTree({ modelId })
    }
  }, [getModelSubItemTree, modelId])

  useEffect(() => {
    if (projectOptions.length) {
      form.setFieldValue('projectId', projectOptions[0].value)
      setProjectId(projectOptions[0].value)
    }
  }, [form, projectOptions])

  useEffect(() => {
    if (energyTypeList?.length) {
      form.setFieldValue('energyTypeId', energyTypeList[0].value)
      setEnergyTypeId(energyTypeList[0].value)
      unit.current = energyTypeList[0].extra
    }
  }, [energyTypeList, form])

  useEffect(() => {
    if (modelList?.length) {
      form.setFieldValue('modelId', modelList[0].value)
      setModelId(modelList[0].value)
    } else {
      form.resetFields(['modelId', 'subItemId'])
      setModelId(undefined)
      subItem.current = null
      onSearch?.(null)
    }
  }, [form, modelList, onSearch])

  useEffect(() => {
    if (subItemTree?.length) {
      form.setFieldValue('subItemId', subItemTree[0].value)
      subItem.current = subItemTree[0]
      onSearch?.({ ...subItemTree[0], unit: unit.current })
    } else {
      form.resetFields(['subItemId'])
      subItem.current = null
      onSearch?.(null)
    }
  }, [form, onSearch, subItemTree])

  const onReset = useCallback(() => {
    setDayType('day')
    form.setFieldValue('dateType', 'day')
    form.setFieldValue('dateTime', [dayjs().subtract(7, 'day'), dayjs().subtract(1, 'day')])
    onSearch?.({ ...subItem.current, unit: unit.current })
  }, [form, onSearch, subItem])

  const onChangeSubItem = (_e: any, o: any) => {
    subItem.current = o
    onSearch?.({ ...o, unit: unit.current })
  }

  const onChangeEnergyType = (e: number, o: any) => {
    setEnergyTypeId(e)
    unit.current = o.extra
  }

  return (
    <Form form={form} layout="inline" style={{ width: '100%' }}>
      <Row justify="space-between" style={{ width: '100%' }}>
        <Row>
          <Form.Item name="projectId">
            <Select onChange={setProjectId} options={projectOptions} style={{ width: 165 }} />
          </Form.Item>
          <Form.Item name="energyTypeId">
            <Select onChange={onChangeEnergyType} style={{ width: 165 }} options={energyTypeList} />
          </Form.Item>
          <Form.Item name="modelId">
            <Select onChange={setModelId} style={{ width: 165 }} options={modelList} />
          </Form.Item>
          <Form.Item name="subItemId">
            <TreeSelect
              treeData={modelId ? subItemTree : []}
              style={{ width: 165 }}
              onSelect={onChangeSubItem}
            />
          </Form.Item>
        </Row>
        <Row>
          <Form.Item name="dateType" initialValue="day">
            <Select onChange={setDayType} options={DATE_TYPE_OPTIONS} style={{ width: 100 }} />
          </Form.Item>
          <Form.Item name="dateTime">
            <DatePicker.RangePicker
              picker={dayType === 'day' ? undefined : (dayType as any)}
              style={{ width: 220 }}
              allowClear={false}
            />
          </Form.Item>
          <ButtonSeries>
            <Button
              type="primary"
              onClick={() =>
                onSearch?.(subItem.current ? { ...subItem.current, unit: unit.current } : null)
              }
            >
              搜索
            </Button>
            <Button onClick={onReset}>重置</Button>
          </ButtonSeries>
        </Row>
      </Row>
    </Form>
  )
}
export default SearchForm
