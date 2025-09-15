/*
 * @Author: liuyue
 * @Date: 2022-04-11 12:12:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-31 17:08:18
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { Row, Col, TimePicker, Checkbox } from 'antd'
import { useMemo, useEffect, useRef, useImperativeHandle, forwardRef, useCallback } from 'react'
import { Form } from '@/components'
import dayjs from 'dayjs'

const dataMoonOption: any[] = []
for (let i = 1; i < 32; i++) {
  dataMoonOption[i] = { label: i, value: i }
}

const TimeOption = {
  0: {
    title: '选择时间',
    //subTitle: '巡更起始时间',
    field: 'TIMEORANGE',
    name: 'dataDay',
    key: '15',
    label: '',
    rules: [{ required: true, message: '请选择时间' }],
  },
  1: {
    title: '选择日期',
    subTitle: '',
    field: 'DAYSELECT',
    name: 'dataWeeks',
    key: '16',
    label: '',
    rules: [{ required: true, message: '请选择日期' }],
    option: [
      { label: '日', value: 7 },
      { label: '一', value: 1 },
      { label: '二', value: 2 },
      { label: '三', value: 3 },
      { label: '四', value: 4 },
      { label: '五', value: 5 },
      { label: '六', value: 6 },
    ],
  },
  2: {
    title: '选择日期',
    subTitle: '',
    field: 'DAYSELECT',
    name: 'dataMoon',
    key: '17',
    label: '',
    rules: [{ required: true, message: '请选择日期' }],
    option: dataMoonOption,
  },
}

const TimeMore: React.ForwardRefRenderFunction<
  any,
  {
    cycleType: number
    form: any
    defaultInfo?: any
    isEdit?: boolean
  }
> = ({ cycleType, form, defaultInfo, isEdit }, ref) => {
  //时间随巡更周期联动
  const timeInfo = useMemo(() => {
    return TimeOption[cycleType]
  }, [cycleType])

  //周期改变时重置数据
  const reset = useCallback(() => {
    form?.setFieldsValue({ dataDay: '', dataWeeks: '', dataMoon: '' })
  }, [form])

  useImperativeHandle(
    ref,
    () => ({
      reset,
    }),
    [reset],
  )

  const timeMoreRef = useRef<HTMLDivElement>(null)

  //编辑设置默认值
  useEffect(() => {
    if (defaultInfo && isEdit) {
      const info = {
        dataDay: [dayjs(defaultInfo?.startTime, 'HH:mm'), dayjs(defaultInfo?.endTime, 'HH:mm')],
        dataWeeks: defaultInfo?.cycleType === 1 ? defaultInfo?.cycleDay.split(',') : undefined,
        dataMoon: defaultInfo?.cycleType === 2 ? defaultInfo?.cycleDay.split(',') : undefined,
      }

      form?.setFieldsValue({
        ...info,
      })
    }
  }, [defaultInfo, form, isEdit])

  const renderData = useMemo(() => {
    switch (timeInfo?.field) {
      case 'TIMEORANGE':
        return (
          <Form.Item
            key={timeInfo.key}
            name={[timeInfo.name]}
            label={timeInfo.label}
            rules={timeInfo.rules}
          >
            <TimePicker.RangePicker format={'HH:mm'} />
          </Form.Item>
        )
      case 'DAYSELECT':
        return (
          <>
            <Form.Item
              key={timeInfo.key}
              name={[timeInfo.name]}
              label={timeInfo.label}
              rules={timeInfo.rules}
            >
              <Checkbox.Group>
                {timeInfo.option?.map((i: any) => {
                  return (
                    <Checkbox value={JSON.stringify(i.value)} key={i.value}>
                      {i.label}
                    </Checkbox>
                  )
                })}
              </Checkbox.Group>
            </Form.Item>
            {/* 周月新增时间选择 */}
            <Form.Item
              key={'15'}
              name={'dataDay'}
              label={''}
              rules={[{ required: true, message: '请选择时间' }]}
            >
              <TimePicker.RangePicker format={'HH:mm'} />
            </Form.Item>
          </>
        )
      default:
        break
    }
  }, [timeInfo])

  return (
    <div className="timeMore" ref={timeMoreRef}>
      <Row>
        <Col span={2} className="title">
          {timeInfo?.title}:
        </Col>
        <Col span={16} className={'data_' + cycleType}>
          {timeInfo?.subTitle && <div className="subTitle">{timeInfo?.subTitle}: </div>}
          {renderData}
        </Col>
      </Row>
    </div>
  )
}
export default forwardRef(TimeMore)
