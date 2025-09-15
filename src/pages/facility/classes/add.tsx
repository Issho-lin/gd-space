import { Form, Modal, ColorPicker } from '@/components'
import { Regs } from '@/utils/check'
import type { FormInstance } from 'antd'
import { Input, TimePicker } from 'antd'
import type { Dayjs } from 'dayjs'
import dayjs from 'dayjs'
import { useEffect } from 'react'
const range = (start: number, end: number) => {
  const result: number[] = []
  for (let i = start; i < end; i++) {
    result.push(i)
  }
  return result
}
interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  onFinish: (value: any) => void
  //   projectList?: OptionsType[]
  id?: number
  editTime: boolean
  confirmLoading?: boolean
}

const AddClasses: React.FC<IP> = ({ visible, onCancel, form, onFinish, id, editTime, confirmLoading }) => {
  const onSubmit = (values: any) => {
    const classesTimeSlot = `${dayjs(values.startTime).format('HH:mm')}-${dayjs(
      values.endTime,
    ).format('HH:mm')}`
    const workClockInTime = values.workClockInTime
      .map((item: any) => dayjs(item).format('HH:mm'))
      .join('-')
    const closingClockInTime = values.closingClockInTime
      .map((item: any) => dayjs(item).format('HH:mm'))
      .join('-')
    const params = {
      ...values,
      workClockInTime,
      closingClockInTime,
      classesTimeSlot,
    }
    delete params.endTime
    delete params.startTime
    onFinish?.(params)
  }

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const onChangeStartTime = (m: Dayjs) => {
    // const workClockInTime = form.getFieldValue('workClockInTime')
    form.setFieldsValue({ workClockInTime: [undefined, m] })
  }
  const onChangeEndTime = (m: Dayjs) => {
    // const closingClockInTime = form.getFieldValue('closingClockInTime')
    form.setFieldsValue({ closingClockInTime: [m, undefined] })
  }
  // 上班时间范围
  const disabledRangeTimeOn = (target: Dayjs) => {
    if (target) {
      const _endTime = dayjs(target)
      const endHours = +_endTime.format('HH')
      const endMinutes = +_endTime.format('mm')
      return {
        disabledHours: () => range(0, 24).splice(endHours + 1, 24 - endHours + 1),
        disabledMinutes: (selectedHour: number) => {
          if (endHours === selectedHour) {
            return range(0, 60).splice(+endMinutes + 1, 60)
          }
          return []
        },
      }
    }
    return {
      disabledHours: () => [],
      disabledMinutes: () => [],
    }
  }
  const disabledRangeTimeOff = (target: Dayjs) => {
    if (target) {
      const _endTime = dayjs(target)
      const endHours = +_endTime.format('HH')
      const endMinutes = +_endTime.format('mm')
      return {
        disabledHours: () => range(0, 24).splice(0, endHours),
        disabledMinutes: (selectedHour: number) => {
          if (endHours === selectedHour) {
            return range(0, 60).splice(0, +endMinutes)
          }
          return []
        },
      }
    }
    return {
      disabledHours: () => [],
      disabledMinutes: () => [],
    }
  }
  return (
    <Modal
      open={visible}
      onCancel={onCancel}
      title={`${id ? '编辑' : '新增'}班次`}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        onFinish={onSubmit}
        layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
      >
        {/* <Form.Item label="项目名称" name="projectId" rules={[{ required: true }]}>
          <Select options={projectList} placeholder="选择项目名称" allowClear={false} />
        </Form.Item> */}
        <Form.Item
          label="班次名称"
          name="classesName"
          rules={[{ required: true }, { pattern: Regs.cnEnNum, message: '仅限中英文及数字' }]}
        >
          <Input placeholder="请输入班次名称" maxLength={30} />
        </Form.Item>
        <Form.Item
          label="班次别名"
          name="classesAlias"
          rules={[{ required: true }, { pattern: Regs.cnEnNum, message: '仅限中英文及数字' }]}
        >
          <Input placeholder="请输入班次别名" maxLength={30} />
        </Form.Item>
        <Form.Item
          label="上班时间"
          name="startTime"
          rules={[{ required: true, message: '请输入上班时间' }]}
        >
          <TimePicker
            disabled={editTime}
            placeholder="请输入上班时间"
            style={{ width: '100%' }}
            format={'HH:mm'}
            onChange={onChangeStartTime as any}
          />
        </Form.Item>
        <Form.Item
          label="上班有效打卡时间"
          name="workClockInTime"
          rules={[{ required: true, message: '请选择有效打卡时间' }]}
        >
          <TimePicker.RangePicker
            disabled={editTime}
            placeholder={['开始时间', '结束时间']}
            style={{ width: '100%' }}
            format={'HH:mm'}
            disabledTime={() => disabledRangeTimeOn(form.getFieldsValue().startTime)}
            inputReadOnly={true}
          />
        </Form.Item>
        <Form.Item
          label="下班时间"
          name="endTime"
          rules={[{ required: true, message: '请输入下班时间' }]}
        >
          <TimePicker
            disabled={editTime}
            placeholder="请输入下班时间"
            style={{ width: '100%' }}
            format={'HH:mm'}
            disabledTime={() => disabledRangeTimeOff(form.getFieldsValue().startTime)}
            onChange={onChangeEndTime as any}
          />
        </Form.Item>
        <Form.Item
          label="下班有效打卡时间"
          name="closingClockInTime"
          rules={[
            { required: true, message: '请选择有效打卡时间' },
            {
              validator: (_rules: any, value: string) => {
                const endTime = form.getFieldValue('endTime')
                const closeStartTime = value?.[0]
                if (!endTime || !closeStartTime) return Promise.resolve()
                const endTimeVal = dayjs(endTime).valueOf()
                const closeStartTimeVal = dayjs(closeStartTime).valueOf()
                if (endTimeVal > closeStartTimeVal)
                  return Promise.reject(new Error('下班有效打卡时间不能早于下班时间'))
                return Promise.resolve()
              },
            },
          ]}
        >
          <TimePicker.RangePicker
            disabled={editTime}
            placeholder={['开始时间', '结束时间']}
            style={{ width: '100%' }}
            format={'HH:mm'}
            disabledTime={() => disabledRangeTimeOff(form.getFieldsValue().endTime)}
            inputReadOnly={true}
          />
        </Form.Item>
        <Form.Item
          label="班次颜色"
          name="classesColour"
          initialValue="#FF0000"
          rules={[{ required: true, message: '请选择班次颜色' }]}
        >
          <ColorPicker />
        </Form.Item>
        <Form.Item
          label="班次字体颜色"
          name="classesFontColor"
          initialValue="#FF0000"
          rules={[{ required: true, message: '请选择班次字体颜色' }]}
        >
          <ColorPicker />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddClasses
