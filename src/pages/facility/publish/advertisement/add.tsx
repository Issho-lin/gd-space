/*
 * @Author: linqibin
 * @Date: 2024-06-20 11:39:20
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-18 10:03:56
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, UploadFile, UploadPicture } from '@components'
import { Checkbox, DatePicker, Input, InputNumber, Radio, Form } from 'antd'
import { CONTENT_TYPE, CONTENT_TYPE_OPTIONS, LINK_TYPE, LINK_TYPE_OPTIONS } from './const'
import type { FormInstanceType } from '@/components/form/type'
import type { RangePickerProps } from 'antd/es/date-picker'
import dayjs from 'dayjs'
import { useEffect } from 'react'

interface IProps {
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  onFinish?: (data: any) => void
  confirmLoading?: boolean
  title: string
  imagePath: string
}

const AddModal: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  onFinish,
  confirmLoading,
  title,
  imagePath,
}) => {
  const contentType = Form.useWatch('contentType', form)
  const linkType = Form.useWatch('linkType', form)

  const disabledDate: RangePickerProps['disabledDate'] = (current) => {
    return current && current < dayjs().subtract(1, 'day').endOf('day')
  }

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  return (
    <Modal
      title={title}
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form form={form} labelCol={{ span: 6 }} wrapperCol={{ span: 14 }} onFinish={onFinish}>
        <Form.Item label="标题" name="title" rules={[{ required: true }]}>
          <Input maxLength={100} showCount placeholder="请输入标题" />
        </Form.Item>
        <Form.Item
          label="发布内容"
          name="contentType"
          initialValue={CONTENT_TYPE.PICTURE}
          rules={[{ required: true }]}
        >
          <Radio.Group>
            {CONTENT_TYPE_OPTIONS.map((item) => (
              <Radio key={item.value} value={item.value}>
                {item.label}
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>
        {contentType === CONTENT_TYPE.PICTURE && (
          <Form.Item
            label={<span />}
            colon={false}
            required={false}
            name="picture"
            extra="建议尺寸:首页顶部轮播图748*267"
            rules={[{ required: true, message: '请上传图片' }]}
          >
            <UploadPicture
              maxCount={1}
              imagePath={imagePath}
              uploadUrl="/platform/ibms/mediaInfoManage/upload"
            />
          </Form.Item>
        )}
        {contentType === CONTENT_TYPE.VIDEO && (
          <Form.Item
            label={<span />}
            colon={false}
            required={false}
            extra="建议大小：10M以内，格式：mp4"
            name="video"
            rules={[{ required: true, message: '请上传视频' }]}
          >
            <UploadFile
              maxCount={1}
              uploadUrl="/platform/ibms/mediaInfoManage/upload"
              maxSize={10 * 1024 * 1024}
              mintype={['mp4']}
            />
          </Form.Item>
        )}
        <Form.Item
          label="链接"
          name="linkType"
          initialValue={LINK_TYPE.NONE}
          rules={[{ required: true }]}
        >
          <Radio.Group>
            {LINK_TYPE_OPTIONS.map((item) => (
              <Radio key={item.value} value={item.value}>
                {item.label}
              </Radio>
            ))}
          </Radio.Group>
        </Form.Item>
        {linkType === LINK_TYPE.URL && (
          <Form.Item
            label={<span />}
            colon={false}
            required={false}
            name="linkUrl"
            rules={[{ required: true, message: '请输入跳转url' }]}
          >
            <Input placeholder="请输入跳转url" maxLength={500} />
          </Form.Item>
        )}
        <Form.Item
          label="发布位置"
          name="pubLocation"
          initialValue={[0]}
          rules={[{ required: true, message: '请选择发布位置' }]}
        >
          <Checkbox.Group>
            <Checkbox value={0}>移动端（客户端）</Checkbox>
          </Checkbox.Group>
        </Form.Item>
        <Form.Item label="排序" name="sort" rules={[{ required: true }]}>
          <InputNumber placeholder="请输入序号" max={99999} min={0} style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item
          label="定时上架"
          name="timerPubTime"
          rules={[
            {
              validator: (_, value) => {
                if (value && dayjs(value).isBefore(dayjs().add(5, 'minute'))) {
                  return Promise.reject(new Error('定时上架时间至少在当前时间5分钟后'))
                }
                return Promise.resolve()
              },
            },
          ]}
        >
          <DatePicker showTime style={{ width: '100%' }} disabledDate={disabledDate} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddModal
