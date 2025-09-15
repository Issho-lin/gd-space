/*
 * @Author: linqibin
 * @Date: 2024-11-06 09:05:30
 * @LastEditors: linqibin
 * @LastEditTime: 2025-02-19 17:44:28
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/detail'
import { Select, SubTitle, UploadPicture } from '@components'
import { useProjectStore } from '@store/projects'
import { Col, Form, Input, InputNumber, Row, Space, TimePicker } from 'antd'
import { BOOKING_DURATION_TYPE_OPTIONS, BOOKING_LIMIT_TYPE_OPTIONS } from './const'
import { useApi, useLocation } from '@hooks'
import { useNavigate } from 'react-router-dom'
import { useUserStore } from '@store/user'
import { useEffect } from 'react'
import type { ResMeetingRoomPages } from '@/api/zone/meetingRoom'
import dayjs from 'dayjs'

const CreateMeetingRoom: React.FC = () => {
  const projectList = useProjectStore((state) => state.projectList)

  const {
    ZoneMeetingRoom: { useMeetingRoomApi, useMeetingRoomDeviceList, useMeetingRoomTypeList },
  } = useApi('Zone')
  const { addMeetingRoom, addLoading, updateMeetingRoom, updateLoading } = useMeetingRoomApi()

  const { roomTypeList } = useMeetingRoomTypeList()
  const { roomDeviceList } = useMeetingRoomDeviceList()

  const { query } = useLocation<{ id: string }>()

  const navigate = useNavigate()

  const [form] = Form.useForm()

  useEffect(() => {
    const data = history.state.usr as ResMeetingRoomPages
    if (data) {
      form.setFieldsValue({
        projectId: data.projectId,
        roomTypeId: data.roomTypeId,
        roomDeviceIds: data.roomDeviceIds?.split(','),
        thumbnailUrl: data.thumbnailUrl,
        roomName: data.roomName,
        seatingCapacity: data.seatingCapacity,
        bookingInformation: data.bookingInformation,
        bookingLimitType: data.bookingLimitType,
        bookingLimit: data.bookingLimit,
        bookingDurationLimitType: data.bookingDurationLimitType,
        bookingDuration: data.bookingDuration,
        singleBookingDurationType: data.singleBookingDurationType,
        singleBookingDuration: data.singleBookingDuration,
        availableTimePeriod: data.availableTimePeriod
          ?.split('~')
          .map((item) => dayjs(item, 'HH:mm')),
      })
    }
  }, [form])

  const onFinish = (values: any) => {
    const params = {
      roomDeviceIds: values.roomDeviceIds.join(','),
      availableTimePeriod: values.availableTimePeriod
        ?.map((item) => dayjs(item).format('HH:mm'))
        ?.join('~'),
    }
    if (query.id) {
      const data = history.state.usr as ResMeetingRoomPages
      updateMeetingRoom(
        {
          ...values,
          ...params,
          id: +query.id,
          enableStatus: data.enableStatus,
        },
        () => {
          navigate(-1)
        },
      )
      return
    }
    addMeetingRoom(
      {
        ...values,
        ...params,
      },
      () => {
        navigate(-1)
      },
    )
  }

  const imagePath = useUserStore((state) => state.imagePath)

  return (
    <Layout
      mode="submit"
      title={query.id ? '编辑会议室' : '新增会议室'}
      onSubmit={() => form.submit()}
      confirmLoading={addLoading || updateLoading}
    >
      <div style={{ paddingTop: 20, paddingBottom: 30, margin: 'auto', maxWidth: 1280 }}>
        <Form form={form} labelCol={{ span: 6 }} wrapperCol={{ span: 16 }} onFinish={onFinish}>
          <SubTitle style={{ marginBottom: 36, fontSize: 14 }}>基础信息</SubTitle>
          <Row>
            <Col span={12}>
              <Form.Item
                label="所属项目"
                name="projectId"
                rules={[{ required: true, message: '请选择项目' }]}
              >
                <Select
                  placeholder="请选择项目"
                  options={projectList}
                  showSearch
                  optionFilterProp="label"
                />
              </Form.Item>
              <Form.Item
                label="会议室类型"
                name="roomTypeId"
                rules={[{ required: true, message: '请选择会议室类型' }]}
              >
                <Select
                  placeholder="请选择会议室类型"
                  options={roomTypeList}
                  showSearch
                  optionFilterProp="label"
                />
              </Form.Item>
              <Form.Item
                label="会议室设备"
                name="roomDeviceIds"
                rules={[{ required: true, message: '请选择会议室设备' }]}
              >
                <Select
                  placeholder="请选择会议室设备"
                  mode="multiple"
                  showSearch
                  optionFilterProp="label"
                  options={roomDeviceList}
                />
              </Form.Item>
              <Form.Item
                label="缩略图"
                name="thumbnailUrl"
                extra="建议上传5M以内的图片，格式：png、jpge、svg"
                rules={[{ required: true, message: '请上传缩略图' }]}
              >
                <UploadPicture
                  mode="simple"
                  imagePath={imagePath}
                  maxSize={5 * 1024 * 1024}
                  accept="image/jpeg,image/jpg,image/png,image/svg+xml"
                />
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item
                label="会议室名称"
                name="roomName"
                rules={[{ required: true, message: '请输入会议室名称' }]}
              >
                <Input
                  placeholder="请输入会议室名称"
                  autoComplete="off"
                  maxLength={100}
                  showCount
                />
              </Form.Item>
              <Form.Item label="容纳人数" name="seatingCapacity">
                <InputNumber
                  placeholder="请输入可容纳人数"
                  style={{ width: '100%' }}
                  min={1}
                  maxLength={6}
                  max={999999}
                  suffix="人"
                />
              </Form.Item>
              <Form.Item label="预定须知" name="bookingInformation">
                <Input.TextArea rows={6} autoComplete="off" maxLength={500} showCount />
              </Form.Item>
            </Col>
          </Row>
          <SubTitle style={{ margin: '36px 0', fontSize: 14 }}>策略配置</SubTitle>
          <Row>
            <Col span={12}>
              <Form.Item
                label={
                  <div>
                    <span style={{ color: '#ff4d4f' }}>*</span> 预定次数限制
                  </div>
                }
              >
                <Space.Compact style={{ width: '100%' }}>
                  <Form.Item
                    noStyle
                    name="bookingLimitType"
                    rules={[{ required: true, message: '请选择预定次数限制' }]}
                  >
                    <Select placeholder="请选择" options={BOOKING_LIMIT_TYPE_OPTIONS} />
                  </Form.Item>
                  <Form.Item
                    noStyle
                    name="bookingLimit"
                    rules={[{ required: true, message: '请输入次数' }]}
                  >
                    <InputNumber
                      placeholder="输入次数"
                      suffix="次"
                      controls={false}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                </Space.Compact>
              </Form.Item>
              <Form.Item
                label={
                  <div>
                    <span style={{ color: '#ff4d4f' }}>*</span> 预定时长限制
                  </div>
                }
              >
                <Space.Compact style={{ width: '100%' }}>
                  <Form.Item
                    noStyle
                    name="bookingDurationLimitType"
                    rules={[{ required: true, message: '请选择预定时长限制' }]}
                  >
                    <Select placeholder="请选择" options={BOOKING_LIMIT_TYPE_OPTIONS} />
                  </Form.Item>
                  <Form.Item
                    noStyle
                    name="bookingDuration"
                    rules={[{ required: true, message: '请输入时长' }]}
                  >
                    <InputNumber
                      placeholder="输入时长"
                      suffix="小时"
                      controls={false}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                </Space.Compact>
              </Form.Item>
              <Form.Item
                label={
                  <div>
                    <span style={{ color: '#ff4d4f' }}>*</span> 单次预定时长
                  </div>
                }
              >
                <Space.Compact style={{ width: '100%' }}>
                  <Form.Item
                    noStyle
                    name="singleBookingDurationType"
                    rules={[{ required: true, message: '请选择单次预定时长' }]}
                  >
                    <Select placeholder="请选择" options={BOOKING_DURATION_TYPE_OPTIONS} />
                  </Form.Item>
                  <Form.Item
                    noStyle
                    name="singleBookingDuration"
                    rules={[{ required: true, message: '请输入时长' }]}
                  >
                    <InputNumber
                      placeholder="输入时长"
                      suffix="小时"
                      controls={false}
                      style={{ width: '100%' }}
                    />
                  </Form.Item>
                </Space.Compact>
              </Form.Item>
              <Form.Item
                label="可用时段"
                name="availableTimePeriod"
                rules={[{ required: true, message: '请选择可用时段' }]}
              >
                <TimePicker.RangePicker
                  style={{ width: '100%' }}
                  showSecond={false}
                  format="HH:mm"
                  minuteStep={30}
                />
              </Form.Item>
            </Col>
          </Row>
        </Form>
      </div>
    </Layout>
  )
}
export default CreateMeetingRoom
