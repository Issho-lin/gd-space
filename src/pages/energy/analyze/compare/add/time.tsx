import type { FormInstance } from 'antd'
import { Modal, Form, Icon } from '@/components'
import { DatePicker, Space } from 'antd'
import type { FormProps } from 'antd'
import dayjs from 'dayjs'
import styles from './add.module.less'
import { useCallback, useEffect } from 'react'

interface IProps {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  onFinish?: (values: FieldType) => void
  confirmLoading?: boolean
  timeType?: number
  tabKey?: string
  projectId?: number
}

export type FieldType = {
  time?: string
  timePeriodOne: string
  timePeriodTwo?: string
  timePeriodThree?: string
  timePeriodFour?: string
  timePeriodFive?: string
}

const AddTime: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  confirmLoading,
  onFinish,
  timeType,
  tabKey,
  projectId,
}) => {
  function getLastDayOfMonth(year, month) {
    return dayjs(new Date(year, month, 0)).endOf('month').format('DD')
  }

  const handleTime = useCallback(
    (v) => {
      const format = timeType === 0 ? 'YYYY-MM-DD' : timeType === 1 ? 'YYYY-MM' : 'YYYY'
      return v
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
        ?.join('~')
    },
    [timeType],
  )

  useEffect(() => {
    if (tabKey !== 'time') return
    if (!timeType && timeType !== 0) return

    let timeList = [
      { period: [dayjs().subtract(7, 'day'), dayjs()] },
      { period: [dayjs().subtract(14, 'day'), dayjs().subtract(7, 'day')] },
    ]

    if (timeType === 1) {
      timeList = [
        { period: [dayjs(), dayjs()] },
        { period: [dayjs().subtract(1, 'month'), dayjs().subtract(1, 'month')] },
      ]
    }

    if (timeType === 2) {
      timeList = [
        { period: [dayjs(), dayjs()] },
        { period: [dayjs().subtract(1, 'year'), dayjs().subtract(1, 'year')] },
      ]
    }

    form.setFieldsValue({ time: timeList })

    onFinish?.({
      timePeriodOne: handleTime(timeList?.[0]?.period),
      timePeriodTwo: handleTime(timeList?.[1]?.period),
    })
  }, [form, tabKey, timeType, projectId, onFinish, handleTime])

  const handleFinish: FormProps<any>['onFinish'] = (v) => {
    onFinish?.({
      timePeriodOne: handleTime(v?.time?.[0]?.period),
      timePeriodTwo: handleTime(v?.time?.[1]?.period),
      timePeriodThree: handleTime(v?.time?.[2]?.period),
      timePeriodFour: handleTime(v?.time?.[3]?.period),
      timePeriodFive: handleTime(v?.time?.[4]?.period),
    })
  }

  //时间
  const disabledDate = useCallback((current) => {
    return current && current > dayjs().endOf('day')
  }, [])

  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      width={600}
      title={'添加时段'}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <div className={styles.compareForm}>
        <div className={styles.tip}>
          <Icon name="alarm" size={16} color={'#4f7aff'} />
          时段不能重复，最多增加5个时段
        </div>
        <Form
          form={form}
          layout={{ labelCol: { span: 7 }, wrapperCol: { span: 24 } }}
          onFinish={handleFinish}
          layoutMode="vertical"
        >
          <Form.List name="time" initialValue={[{}]}>
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }, index) => {
                  return (
                    <Form.Item<FieldType>
                      key={key}
                      label={'时段' + (index + 1)}
                      className={fields.length === index + 1 ? 'statisticalTimePeriod-last' : ''}
                      colon={index === 0}
                      rules={[{ required: true, message: '请选择时间' }]}
                    >
                      <Form.Item
                        noStyle
                        {...restField}
                        name={[name, 'period']}
                        rules={[{ required: true, message: '请选择时间' }]}
                      >
                        <DatePicker.RangePicker
                          placeholder={['开始时间', '结束时间']}
                          style={{ width: 600 }}
                          disabledDate={disabledDate}
                          picker={timeType === 0 ? 'day' : timeType === 1 ? 'month' : 'year'}
                        />
                      </Form.Item>

                      <Space style={{ alignItems: 'center' }}>
                        {fields.length > 1 && index > 0 && (
                          <span className="add-button" onClick={() => remove(name)}>
                            -
                          </span>
                        )}
                        {index === fields.length - 1 && index < 4 && (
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
        </Form>
      </div>
    </Modal>
  )
}
export default AddTime
