/*
 * @Author: linqibin
 * @Date: 2024-06-20 11:39:20
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-25 11:39:44
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon, RichEditor, Modal, Select } from '@components'
import { Checkbox, DatePicker, Input, Form, Space, Button, Row, Col } from 'antd'
import type { FormInstanceType } from '@/components/form/type'
import TagManage from '../tag'
import { useEffect, useState } from 'react'
import { useApi } from '@hooks'
import dayjs from 'dayjs'
import type { RangePickerProps } from 'antd/es/date-picker'

interface IProps {
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  onFinish?: (data: any) => void
  confirmLoading?: boolean
  title: string
  projectId?: number
  projectName?: string
}

const AddModal: React.FC<IProps> = ({
  visible,
  onCancel,
  form,
  onFinish,
  title,
  projectId,
  projectName,
}) => {
  const [showTag, setShowTag] = useState(false)

  const {
    Publish: { useTagApi },
  } = useApi('Facility')
  const { getTagList, tagList } = useTagApi()

  useEffect(() => {
    if (visible && projectId) {
      getTagList({ projectId, tagType: 'PUB_INFO' })
    }
  }, [getTagList, projectId, visible])

  const onTagUpdateFinished = () => {
    if (projectId) {
      form.resetFields(['tagId'])
      getTagList({ projectId, tagType: 'PUB_INFO' })
    }
  }

  const disabledDate: RangePickerProps['disabledDate'] = (current) => {
    return current && current < dayjs().subtract(1, 'day').endOf('day')
  }

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  return (
    <>
      <Modal
        title={title}
        width="50vw"
        centered
        open={visible}
        onCancel={onCancel}
        onOk={() => form.submit()}
      >
        <Form form={form} labelCol={{ span: 6 }} wrapperCol={{ span: 16 }} onFinish={onFinish}>
          <Row>
            <Col span={12}>
              <Form.Item label="标题" name="title" rules={[{ required: true }]}>
                <Input maxLength={100} showCount placeholder="请输入标题" />
              </Form.Item>
              <Form.Item label="简短描述" name="pubDesc" rules={[{ required: true }]}>
                <Input
                  placeholder="请输入描述"
                  maxLength={500}
                  showCount
                  style={{ width: '100%' }}
                />
              </Form.Item>
              <Form.Item
                label="发布位置"
                name="pubLocation"
                rules={[{ required: true, message: '请选择发布位置' }]}
                initialValue={[0]}
              >
                <Checkbox.Group>
                  <Checkbox value={0}>移动端（客户端）</Checkbox>
                </Checkbox.Group>
              </Form.Item>
            </Col>
            <Col span={12}>
              <Form.Item label="标签" required wrapperCol={{ span: 18 }}>
                <Space>
                  <Form.Item
                    noStyle
                    name="tagId"
                    rules={[{ required: true, message: '请选择标签' }]}
                  >
                    <Select placeholder="请选择标签" options={tagList} style={{ width: 260 }} />
                  </Form.Item>
                  <Button
                    onClick={() => setShowTag(true)}
                    type="primary"
                    icon={<Icon name="edit" />}
                  />
                </Space>
              </Form.Item>
              <Form.Item label="关键词" name="keywords" rules={[{ required: true }]}>
                <Input
                  placeholder="输入多个关键词用英文逗号隔开"
                  style={{ width: '100%' }}
                  maxLength={500}
                />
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
            </Col>
          </Row>
          <Form.Item
            label="文章内容"
            name="content"
            required
            rules={[
              {
                validator: (_, v) => {
                  if (!v || v === '<p><br></p>') {
                    return Promise.reject(new Error('请输入文章内容'))
                  }
                  return Promise.resolve()
                },
              },
            ]}
            labelCol={{ span: 3 }}
            wrapperCol={{ span: 20 }}
          >
            <RichEditor />
          </Form.Item>
        </Form>
      </Modal>
      <TagManage
        visible={showTag}
        onClose={() => setShowTag(false)}
        projectId={projectId}
        projectName={projectName}
        onSuccess={onTagUpdateFinished}
      />
    </>
  )
}
export default AddModal
