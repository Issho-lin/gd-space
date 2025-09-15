/*
 * @Author: liuyue
 * @Date: 2024-06-17 15:53:59
 * @LastEditors: liuyue
 * @LastEditTime: 2024-06-24 14:35:29
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Select } from '@/components'
import { useApi } from '@hooks'
import { DatePicker, TreeSelect } from 'antd'
import dayjs from 'dayjs'
import { useCallback, useEffect, useMemo, useState } from 'react'

const timeTypeOp = [
  {
    label: '天',
    value: 0,
  },
  {
    label: '月',
    value: 1,
  },
  {
    label: '年',
    value: 2,
  },
]

interface IProps {
  onSearch?: (v: any) => void
  tabKey?: string
  energyOptions: any[]
  projectId?: number
  timeType: number
  setTimeType: any
}
const Filter: React.FC<IProps> = ({
  onSearch,
  tabKey,
  energyOptions,
  projectId,
  timeType,
  setTimeType,
}) => {
  const [form] = Form.useForm()
  const [energyTypeId, setEnergyTypeId] = useState()

  const [energyModelSubItemId, setEnergyModelSubItemId] = useState<any>()
  const [timePeriod, setTimePeriod] = useState<any>()

  const { useEnergyModelApi } = useApi('EnergyQuota')
  const { getModelList, modelList, getModelSubItemTree, subItemTree } = useEnergyModelApi()

  //能耗
  useEffect(() => {
    setEnergyTypeId(energyOptions?.[0]?.value)
    form?.setFieldsValue({ energyTypeId: energyOptions?.[0]?.value })
  }, [energyOptions, form])

  //分项
  const initModelTree = useCallback(
    (modelId: number) => {
      getModelSubItemTree({ modelId }).then((res) => {
        form?.setFieldsValue({ energyModelSubItemId: res?.[0]?.value })
        setEnergyModelSubItemId(res?.[0]?.value)
      })
    },
    [form, getModelSubItemTree],
  )
  //模型
  useEffect(() => {
    if (!projectId || !energyTypeId) {
      return
    }
    getModelList({ projectId, energyTypeId, modelStatus: 1 }).then((res) => {
      const defultEnergyModelId = res?.[0]?.value
      form?.setFieldsValue({ energyModelId: defultEnergyModelId })

      form?.resetFields(['energyModelSubItemId'])
      initModelTree(defultEnergyModelId)
    })
  }, [energyTypeId, form, getModelList, initModelTree, projectId])

  //时间
  const disabledDate = useCallback((current) => {
    return current && current > dayjs().endOf('day')
  }, [])

  useEffect(() => {
    form?.setFieldsValue({
      timeType: 0,
      timePeriod: [dayjs().subtract(7, 'day'), dayjs()],
      energyTypeId: energyOptions?.[0]?.value,
    })

    setTimeType(0)
    setTimePeriod([dayjs().subtract(7, 'day'), dayjs()])

    setEnergyTypeId(energyOptions?.[0]?.value)
  }, [energyOptions, form, tabKey, projectId, setTimeType])

  function getLastDayOfMonth(year, month) {
    return dayjs(new Date(year, month, 1)).endOf('month').format('DD')
  }

  useEffect(() => {
    const format = timeType === 0 ? 'YYYY-MM-DD' : timeType === 1 ? 'YYYY-MM' : 'YYYY'

    onSearch?.({
      subItemId: energyModelSubItemId,
      subItemName: subItemTree?.find((item) => item.value === energyModelSubItemId)?.label,
      timeType,
      timePeriod: timePeriod
        ?.map((item, index) => {
          return timeType === 0
            ? dayjs(item)?.format(format)
            : timeType === 1
            ? dayjs(item)?.format(format) +
              (index === 0
                ? '-01'
                : '-' + getLastDayOfMonth(dayjs(item)?.format('YYYY'), dayjs(item)?.format('MM')))
            : dayjs(item)?.format(format) + (index === 0 ? '-01-01' : '-12-31')
        })
        ?.join('~'),
    })
  }, [energyModelSubItemId, onSearch, subItemTree, timePeriod, timeType])

  return (
    <>
      <Form
        layoutMode="inline"
        form={form}
        layout={
          {
            // labelCol: { span: 8 },
            // wrapperCol: { span: 16 },
          }
        }
      >
        <Form.Item name="timeType" label={'时间维度'}>
          <Select
            options={timeTypeOp}
            placeholder="请选择时间维度"
            style={{ width: 140 }}
            value={timeType}
            onChange={(v) => {
              setTimeType(v)
            }}
          />
        </Form.Item>
        {tabKey === 'time' && (
          <>
            <Form.Item name="energyTypeId" label={'能源类型'}>
              <Select
                options={energyOptions}
                placeholder="请选择能源类型"
                style={{ width: 140 }}
                value={energyTypeId}
                onChange={(v) => {
                  setEnergyTypeId(v)
                }}
                allowClear={false}
              />
            </Form.Item>
            <Form.Item name="energyModelId" label={'模型名称'}>
              <Select
                options={modelList}
                placeholder="请选择模型名称"
                style={{ width: 140 }}
                allowClear={false}
                onChange={(v) => {
                  initModelTree(v)
                  form?.resetFields(['energyModelSubItemId'])
                }}
              />
            </Form.Item>
            <Form.Item name="energyModelSubItemId" label={'分项名称'}>
              <TreeSelect
                fieldNames={{ label: 'label', value: 'value' }}
                style={{ width: 160 }}
                placeholder="选择分项"
                treeData={subItemTree}
                allowClear={false}
                value={energyModelSubItemId}
                onChange={(v) => {
                  setEnergyModelSubItemId(v)
                }}
              />
            </Form.Item>
          </>
        )}
        {(tabKey === 'model' || tabKey === 'subitem') && (
          <Form.Item name="timePeriod" label={'时间段'}>
            <DatePicker.RangePicker
              placeholder={['开始时间', '结束时间']}
              style={{ width: 300 }}
              disabledDate={disabledDate}
              picker={timeType === 0 ? 'day' : timeType === 1 ? 'month' : 'year'}
              defaultValue={[dayjs().subtract(7, 'day'), dayjs()]}
              value={timePeriod}
              onChange={(v) => {
                setTimePeriod(v)
              }}
            />
          </Form.Item>
        )}

        {/* <Button type="primary" icon="search" onClick={onFilterSearch}>
          搜索
        </Button> */}
        {/* <Button onClick={onReset}>重置</Button> */}
      </Form>
    </>
  )
}
export default Filter
