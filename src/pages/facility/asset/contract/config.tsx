/*
 * @Author: linqibin
 * @Date: 2023-07-26 10:27:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 10:10:20
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Drawer, Form, Select } from '@/components'
import { Col, InputNumber, Radio, Row, Space, Tag } from 'antd'
import { useEffect, useState } from 'react'
import type { CheckedList } from '../expire/maturity/person'
import { hoursOptions } from '../expire/maturity/const'
import PersonSelect from '../expire/maturity/person'
import styles from './config.module.less'

interface IProps {
  visible: boolean
  onClose?: () => void
  onOk?: (params: any) => void
  confirmLoading?: boolean
}

const MessageConfig: React.FC<IProps> = ({ visible, onClose, onOk, confirmLoading }) => {
  const [form] = Form.useForm()

  const [showPerson, setShowPerson] = useState(false)

  const [messageType, setMessageType] = useState<number>()

  const onOpenPersonSelect = () => {
    setShowPerson(true)
  }

  const [personList, setPersonList] = useState<CheckedList[]>([])
  const onPersonSelect = (value: any) => {
    console.log(value)
    setPersonList(value)
    setShowPerson(false)
  }

  const onDeletePerson = (item: CheckedList) => {
    setPersonList((list) => list.filter((key) => !(key.id === item.id && key.type === item.type)))
  }

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setPersonList([])
    }
  }, [form, visible])

  const onFinish = (values: any) => {
    console.log(values)
    const staffList = personList
      .filter((item) => item.type === 'employee')
      .map((item) => ({
        employeeId: item.id,
        employeeName: item.name,
        employeeCode: item.code,
        selectDimension: 0,
      }))

    const roleList = personList
      .filter((item) => item.type === 'role')
      .map((item) => ({
        roleId: item.id,
        roleName: item.name,
        roleCode: item.code,
        selectDimension: 1,
      }))

    const params = {
      ...values,
      notifierList: [...staffList, ...roleList],
    }
    onOk?.(params)
  }

  return (
    <Drawer open={visible} onClose={onClose} width={800} title="消息配置" forceRender={false}>
      <Form form={form} style={{ marginTop: 40, paddingBottom: 40 }} onFinish={onFinish}>
        <Row>
          <Col span={24}>
            <Form.Item label="消息类型" required labelCol={{ span: 4 }} wrapperCol={{ span: 20 }}>
              <Row align="middle">
                <Form.Item
                  noStyle
                  name="messageType"
                  rules={[{ required: true, message: '请选择消息类型' }]}
                  initialValue={0}
                >
                  <Radio.Group onChange={(e) => setMessageType(e.target.value)}>
                    <Radio value={0}>到期提醒</Radio>
                    <Radio value={1}>即将到期提醒</Radio>
                  </Radio.Group>
                </Form.Item>
                {messageType === 1 && (
                  <Space style={{ marginLeft: 20 }}>
                    <span>到期前</span>
                    <Form.Item
                      name="daysBeforeExpire"
                      noStyle
                      rules={[{ required: true, message: '请填写天数' }]}
                    >
                      <InputNumber min={0} />
                    </Form.Item>
                    <span>天</span>
                  </Space>
                )}
              </Row>
            </Form.Item>
            <Form.Item
              label="消息提醒时间"
              labelCol={{ span: 4 }}
              wrapperCol={{ span: 20 }}
              required
            >
              <Space>
                <Form.Item
                  noStyle
                  name="messageReminderTime"
                  rules={[{ required: true, message: '请选择消息提醒时间' }]}
                >
                  <Select options={hoursOptions} style={{ width: 200 }} />
                </Form.Item>
                <span>时</span>
              </Space>
            </Form.Item>
            <Form.Item
              label="消息接收人"
              required
              style={{ marginBottom: 6 }}
              labelCol={{ span: 4 }}
              wrapperCol={{ span: 20 }}
              name="notifierList"
              rules={[
                {
                  validator: () => {
                    if (personList.length === 0) {
                      return Promise.reject(new Error('请选择消息接收人'))
                    }
                    return Promise.resolve()
                  },
                },
              ]}
            >
              <a onClick={onOpenPersonSelect} style={{ marginLeft: 20 }}>
                选择
              </a>
            </Form.Item>
          </Col>
          <Col span={24}>
            <Form.Item
              labelCol={{ span: 4 }}
              wrapperCol={{ span: 20 }}
              label={<span style={{ opacity: 0 }} />}
              colon={false}
            >
              <Row>
                {personList.map((item) => (
                  <Tag
                    key={`${item.type}-${item.id}`}
                    closable
                    onClose={() => onDeletePerson(item)}
                    color="blue"
                    style={{ marginBottom: 10 }}
                  >
                    {item.name}
                  </Tag>
                ))}
              </Row>
            </Form.Item>
          </Col>
        </Row>
      </Form>
      <div className={styles.operation}>
        <Button
          type="primary"
          onClick={() => {
            form.submit()
          }}
          loading={confirmLoading}
        >
          确认
        </Button>
        <Button onClick={onClose}>取消</Button>
      </div>
      <PersonSelect
        visible={showPerson}
        onCancel={() => setShowPerson(false)}
        onSubmit={onPersonSelect}
        selectedList={personList}
      />
    </Drawer>
  )
}
export default MessageConfig
