/*
 * @Author: liuyue
 * @Date: 2024-06-05 17:30:18
 * @LastEditors: linqibin
 * @LastEditTime: 2025-01-20 16:20:41
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { FormInstance } from 'antd'
import { Modal, Form, Select } from '@/components'
import { Checkbox, Input, InputNumber, Radio, Space, TimePicker } from 'antd'
import type { FormProps } from 'antd'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import styles from './create.module.less'
import { peakFlatValleyOp, periodOption, timePeriodOption } from './const'
import dayjs from 'dayjs'

interface IProps {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  onFinish?: (values: FieldType) => void
  confirmLoading?: boolean
  energyOptions?: any[]
  id?: number
}

export type FieldType = {
  energyTypeId?: number
  peakFlatValley?: number
  timePeriodName?: string
  timePeriodPrice?: number
  statisticalPeriod?: string
  customDays?: string[]
  timePeriodFlag?: number
  statisticalTimePeriod?: string
  id?: number
}

const TimeRangePicker: React.FC<{ value?: any; onChange?: (v: any) => void }> = ({
  value,
  onChange,
}) => {
  const start = useRef<any>(null)
  const end = useRef<any>(null)

  useEffect(() => {
    console.log(value)
    if (value) {
      start.current = value[0]
      end.current = value[1]
    }
  }, [value])

  const [openStart, setOpenStart] = useState(false)
  const [openEnd, setOpenEnd] = useState(false)

  return (
    <Space.Compact>
      <TimePicker
        showNow={false}
        placeholder="开始时间"
        format="HH:00"
        open={openStart}
        onOpenChange={setOpenStart}
        value={value ? value[0] : null}
        onChange={(v) => {
          if (!v || !end.current) {
            start.current = v
          } else if (dayjs(v).isBefore(dayjs(end.current))) {
            start.current = v
          } else if (dayjs(v).isAfter(dayjs(end.current))) {
            start.current = end.current
            end.current = v
          }
          if (!end.current) {
            setOpenEnd(true)
            end.current = dayjs(dayjs(start.current).format('HH:59'), 'HH:mm')
          }
          console.log(start.current, end.current)
          onChange?.([start.current, end.current])
        }}
      />
      <Input readOnly value="~" style={{ width: 30, textAlign: 'center', padding: 0 }} />
      <TimePicker
        showNow={false}
        placeholder="结束时间"
        format="HH:59"
        open={openEnd}
        onOpenChange={setOpenEnd}
        value={value ? value[1] : null}
        onChange={(v) => {
          if (!v || !start.current) {
            end.current = v
          } else if (dayjs(v).isAfter(dayjs(start.current))) {
            end.current = v
          } else if (dayjs(v).isBefore(dayjs(start.current))) {
            end.current = start.current
            start.current = v
          }
          if (!start.current) {
            setOpenStart(true)
            start.current = dayjs(dayjs(end.current).format('HH:00'), 'HH:mm')
          }
          console.log(start.current, end.current)
          onChange?.([start.current, end.current])
        }}
      />
    </Space.Compact>
  )
}

const AddEnergyCharge: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  confirmLoading,
  onFinish,
  energyOptions,
  id,
}) => {
  const [statisticalPeriod, setStatisticalPeriod] = useState(1)

  const [timePeriodFlag, setTimePeriodFlag] = useState(1)

  const [energyType, setEnergyType] = useState()

  const energyUnit = useMemo(() => {
    return energyOptions?.find((v) => v.value === energyType)?.unit
  }, [energyOptions, energyType])

  const handleFinish: FormProps<any>['onFinish'] = (values) => {
    onFinish?.({
      ...values,
      id,
      customDays: values?.customDays?.join(','),
      statisticalTimePeriod:
        values?.timePeriodFlag === 1
          ? '00-23'
          : values?.statisticalTimePeriod
              ?.map((item) => {
                return (
                  dayjs(item?.period?.[0])?.format('HH') +
                  '-' +
                  dayjs(item?.period?.[1])?.format('HH')
                )
              })
              ?.join(','),
    })
  }

  const handleTimePeriodFlagChange = useCallback((e) => {
    setTimePeriodFlag(e.target.value)
  }, [])

  useEffect(() => {
    if (visible && !id) {
      form?.setFieldsValue({ statisticalPeriod: 1, timePeriodFlag: 1 })
    }
  }, [form, id, visible])

  useEffect(() => {
    if (visible) {
      setStatisticalPeriod(form?.getFieldValue('statisticalPeriod'))
      setTimePeriodFlag(form?.getFieldValue('timePeriodFlag'))
      setEnergyType(form?.getFieldValue('energyTypeId'))
    }
  }, [form, id, visible])

  useEffect(() => {
    if (visible && !id) {
      setEnergyType(energyOptions?.[0]?.value)
    }
  }, [energyOptions, id, visible])

  useEffect(() => {
    if (visible && !id) {
      form.setFieldsValue({ energyTypeId: energyOptions?.[0]?.value })
    }
  }, [energyOptions, form, id, visible])

  const onTimePeriodNameChange = useCallback(
    (e: any) => {
      //截取出中英文和数字
      const reg = /[\u4e00-\u9fa5a-zA-Z0-9]/g
      const value = e.target.value?.match(reg)?.join('') || ''
      const newValue = value.slice(0, 20)
      form.setFieldsValue({ timePeriodName: newValue })
    },
    [form],
  )

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      width={600}
      title={!!id ? '编辑' : '新增'}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <div className={styles.chargeForm}>
        <Form
          form={form}
          layout={{ labelCol: { span: 7 }, wrapperCol: { span: 17 } }}
          onFinish={handleFinish}
        >
          <Form.Item<FieldType>
            label="能源类型"
            name="energyTypeId"
            rules={[{ required: true, message: '请选择能源类型' }]}
          >
            <Select
              options={energyOptions}
              placeholder="选择能源类型"
              value={energyType}
              onChange={(v) => {
                setEnergyType(v)
              }}
            />
          </Form.Item>

          <Form.Item<FieldType>
            label="峰平谷标识"
            name="peakFlatValley"
            rules={[{ required: true, message: '请选择峰平谷标识' }]}
          >
            <Select options={peakFlatValleyOp} placeholder="选择峰平谷标识" />
          </Form.Item>

          <Form.Item<FieldType>
            label="时段名称"
            name="timePeriodName"
            rules={[{ required: true, message: '请输入时段名称' }]}
          >
            <Input
              autoComplete="off"
              placeholder="输入时段名称(不支持特殊字符和空格)"
              maxLength={20}
              showCount
              onBlur={(e) => onTimePeriodNameChange(e)}
            />
          </Form.Item>

          <Form.Item<FieldType>
            label="时段定价"
            name="timePeriodPrice"
            rules={[{ required: true, message: '请输入时段定价' }]}
          >
            <InputNumber
              autoComplete="off"
              placeholder="时段定价"
              style={{ width: '100%' }}
              min={0}
              max={999.99}
              addonAfter={'元/' + energyUnit}
            />
          </Form.Item>

          <Form.Item<FieldType>
            label="统计周期"
            name="statisticalPeriod"
            rules={[{ required: true, message: '请选择统计周期' }]}
          >
            <Radio.Group onChange={(e) => setStatisticalPeriod(e.target.value)}>
              {periodOption?.map((i) => {
                return (
                  <Radio value={i.value} key={i.value} disabled={i.disable}>
                    {i.label}
                  </Radio>
                )
              })}
            </Radio.Group>
          </Form.Item>

          {statisticalPeriod === 3 && (
            <Form.Item<FieldType>
              label=""
              name="customDays"
              rules={[{ required: true, message: '请至少选择一个时间' }]}
            >
              <Checkbox.Group>
                {timePeriodOption?.map((i: any) => {
                  return (
                    <Checkbox value={JSON.stringify(i.value)} key={i.value}>
                      {i.label}
                    </Checkbox>
                  )
                })}
              </Checkbox.Group>
            </Form.Item>
          )}

          <Form.Item<FieldType>
            label="统计时段"
            name="timePeriodFlag"
            rules={[{ required: true, message: '请选择统计时段' }]}
          >
            <Radio.Group onChange={(e) => handleTimePeriodFlagChange(e)} value={timePeriodFlag}>
              <Radio value={1} key={1}>
                全天
              </Radio>
              <Radio value={2} key={2}>
                自定义
              </Radio>
            </Radio.Group>
          </Form.Item>
          {timePeriodFlag === 2 && (
            <Form.List name="statisticalTimePeriod" initialValue={[{}]}>
              {(fields, { add, remove }) => (
                <>
                  {fields.map(({ key, name, ...restField }, index) => {
                    return (
                      <Form.Item<FieldType>
                        key={key}
                        label={''}
                        className={fields.length === index + 1 ? 'statisticalTimePeriod-last' : ''}
                        colon={index === 0}
                        rules={[{ required: true, message: '请选择时间' }]}
                      >
                        <Form.Item
                          noStyle
                          {...restField}
                          name={[name, 'period']}
                          // rules={[{ required: true, message: '请选择时间' }]}
                          validateTrigger={['onSubmit', 'onChange']}
                          rules={[
                            {
                              validator: (_, values) => {
                                if (!values || values.some((item) => !item)) {
                                  return Promise.reject(new Error('请选择开始时间和结束时间'))
                                }
                                return Promise.resolve()
                              },
                            },
                          ]}
                        >
                          <TimeRangePicker />
                        </Form.Item>

                        <Space style={{ alignItems: 'center' }}>
                          {fields.length > 1 && (
                            <span className="add-button" onClick={() => remove(name)}>
                              -
                            </span>
                          )}
                          {index === fields.length - 1 && (
                            <span className="add-button" onClick={() => add()}>
                              +
                            </span>
                          )}
                        </Space>
                      </Form.Item>
                    )
                  })}
                </>
              )}
            </Form.List>
          )}
        </Form>
      </div>
    </Modal>
  )
}
export default AddEnergyCharge
