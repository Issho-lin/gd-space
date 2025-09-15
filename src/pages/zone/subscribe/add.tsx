import { Modal } from '@components'
import { Form, Input, message } from 'antd'
import PersonSelect from '../components/PersonSelect'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { CheckedList } from '../components/PersonSelect/modal'
import { useApi } from '@hooks'
import dayjs from 'dayjs'
import TimeSelect from './components/timeSelect'

// 会议室预订组件
const AddModal: React.FC<{
  onFinish: (values: any) => void
  form?: any
  onOk?: () => void
  onCancel: () => void
  showModal: boolean
  roomInfo: any
  projectId?: any
  confirmLoading?: boolean
}> = ({ onFinish, form, onOk, onCancel, showModal, roomInfo, projectId, confirmLoading }) => {
  const {
    ZoneSubscribe: { useZoneSubscribeApi },
  } = useApi('Zone')
  const { getAppointmentTimeListApi, appointmentTimeList, checkReservation } = useZoneSubscribeApi()

  const [personList, setPersonList] = useState<CheckedList[]>([]) // 参会人员列表
  const [appointmentTime, setAppointmentTime] = useState<string[]>([]) // 预定时间
  const [bookedTimeList, setBookedTimeList] = useState<Set<string>>(new Set()) // 已预定时间列表

  // 获取已预定的时间列表
  const getBookedTimeList = useCallback(async () => {
    if (!roomInfo?.meetingRoomId || !roomInfo?.appointmentDate || !showModal) {
      return
    }
    await getAppointmentTimeListApi({
      meetingRoomId: roomInfo?.meetingRoomId,
      appointmentDate: roomInfo?.appointmentDate,
    })
  }, [getAppointmentTimeListApi, roomInfo?.appointmentDate, roomInfo?.meetingRoomId, showModal])

  // 处理API返回的已预定时间列表
  useEffect(() => {
    const timeSet = new Set<string>()

    const date = dayjs(roomInfo?.appointmentDate).format('YYYY-MM-DD')

    appointmentTimeList?.forEach((item) => {
      const [start, end] = item.split('~').map((t) => `${date} ${t}`)

      const _start = dayjs(start, 'YYYY-MM-DD HH:mm')
      const _end = dayjs(end, 'YYYY-MM-DD HH:mm')

      for (let i = _start; i.isBefore(_end) || i.isSame(_end); i = i.add(30, 'minute')) {
        timeSet.add(i.format('HH:mm'))
      }
    })
    // 更新已预定的时间段列表
    setBookedTimeList(timeSet)
  }, [appointmentTimeList, roomInfo?.appointmentDate])

  // 获取已预定时间列表的副作用
  useEffect(() => {
    getBookedTimeList()
  }, [getBookedTimeList])

  // 计算可选的时间范围
  const timeRanges = useMemo(() => {
    if (!roomInfo?.availableTimePeriod) {
      return []
    }

    // 解析开始和结束时间
    const [start, end] = roomInfo.availableTimePeriod.split('~')
    const date = dayjs(roomInfo?.appointmentDate).format('YYYY-MM-DD') // 确保日期格式正确
    const _start = dayjs(`${date} ${start}`, 'YYYY-MM-DD HH:mm')
    const _end = dayjs(`${date} ${end}`, 'YYYY-MM-DD HH:mm')

    const ranges: string[] = []
    for (let i = _start; i.isBefore(_end) || i.isSame(_end); i = i.add(30, 'minute')) {
      ranges.push(i.format('HH:mm'))
    }

    return ranges
  }, [roomInfo])

  // 计算预定时间段
  const bookingTime = useMemo(() => {
    if (appointmentTime.length === 0) {
      return ''
    }
    if (appointmentTime.length === 1) {
      return `${appointmentTime[0]}~${dayjs(`${roomInfo?.appointmentDate} ${appointmentTime[0]}`)
        .add(30, 'minute')
        .format('HH:mm')}`
    }

    return appointmentTime.join('~')
  }, [appointmentTime, roomInfo?.appointmentDate])

  // 当模态框关闭时清空参会人员列表
  useEffect(() => {
    if (!showModal) {
      setPersonList([])
      setAppointmentTime([])
      setBookedTimeList(new Set())
    }
  }, [showModal])

  // 表单提交处理
  const onAddFinish = useCallback(
    async (values) => {
      if (!bookingTime) {
        message.warning('请选择预定时间')
        return
      }

      const params = {
        ...values,
        meetingRoomId: roomInfo?.meetingRoomId,
        appointmentDate: roomInfo?.appointmentDate,
        participant: JSON.stringify(
          personList?.map((item) => ({
            userId: item.id,
            userName: item.name,
            type: item.type,
          })),
        ),
        appointmentTime: bookingTime,
      }

      await checkReservation(params, () => {
        onFinish(params)
      }) // 检查预约
    },
    [bookingTime, personList, roomInfo, checkReservation, onFinish],
  )

  return (
    <Modal
      open={showModal}
      onOk={onOk}
      onCancel={onCancel}
      title={`预定 ${roomInfo?.appointmentDate} ${roomInfo?.meetingRoomName}`}
      width={1200}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        labelCol={{
          span: 5,
        }}
        wrapperCol={{
          span: 16,
        }}
        onFinish={onAddFinish}
        style={{ margin: 'auto' }}
      >
        <Form.Item
          name="meetingRoomTopic"
          label="会议主题"
          rules={[{ required: true, message: '请输入会议主题' }]}
          colon={false}
        >
          <Input placeholder="请输入会议主题" maxLength={50} showCount />
        </Form.Item>

        <Form.Item
          name="participant"
          label="参会人员"
          rules={[{ required: true, message: '请选择参会人员' }]}
          colon={false}
        >
          <PersonSelect
            projectId={projectId}
            placeholder="设置"
            value={personList}
            onChange={setPersonList}
            isEmployee={true}
          />
        </Form.Item>

        <Form.Item
          name="meetingAgenda"
          label="会议议题"
          colon={false}
          required={false}
          labelCol={{
            span: 5,
          }}
          wrapperCol={{
            span: 16,
          }}
        >
          <Input.TextArea placeholder="请输入会议议题" maxLength={500} showCount rows={4} />
        </Form.Item>
      </Form>

      <TimeSelect
        timeRanges={timeRanges}
        bookedTimeList={bookedTimeList}
        value={appointmentTime}
        onChange={setAppointmentTime}
      />
    </Modal>
  )
}

export default AddModal
