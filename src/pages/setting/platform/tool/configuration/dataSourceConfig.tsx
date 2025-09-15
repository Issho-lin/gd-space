/*
 * @Author: liuyue
 * @Date: 2024-11-29 09:00:52
 * @LastEditors: linqibin
 * @LastEditTime: 2025-03-19 10:59:51
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import Code from '@/components/code'
import { Modal } from '@components'
import { Col, Form, Input, InputNumber, Row, Switch, Tabs } from 'antd'
import { useEffect, useState } from 'react'

const DataSourceConfigModel: React.FC<{
  onFinish: (values: any) => void
  form?: any
  onOk?: () => void
  onCancel: () => void
  visible: boolean
  id?: any
  confirmLoading?: boolean
  slaveUrl?: string
}> = ({ onFinish, form, onOk, onCancel, visible, id, confirmLoading, slaveUrl }) => {
  const [bodyCode, setBodyCode] = useState('')
  const [responseCode, setResponseCode] = useState('')
  const [activeKey, setActiveKey] = useState('msgBodyFun')

  const [defaultObj, setDefaultObj] = useState({})

  useEffect(() => {
    if (slaveUrl) {
      const sourceObj = JSON.parse(decodeURIComponent(slaveUrl))
      setBodyCode(sourceObj?.msgBodyFun || '')
      setResponseCode(sourceObj?.msgResponseFun || '')
      setDefaultObj({ httpRulesFun: sourceObj?.httpRulesFun })
      form.setFieldsValue({ ...sourceObj })
    }
  }, [form, slaveUrl])

  useEffect(() => {
    if (!visible) {
      setBodyCode('')
      setResponseCode('')
      setActiveKey('msgBodyFun')
      setDefaultObj({})
    }
  }, [visible])

  const items = [
    {
      key: 'msgBodyFun',
      label: '构造消息体',
      children: (
        <div>
          function returnMsgBody(arguments) &#123;
          <Code
            isView={false}
            code={bodyCode}
            // visible={visible && activeKey === 'msgBodyFun'}
            id={'msg'}
            onChange={(v) => {
              setBodyCode(v)
            }}
          />
          &#125;
        </div>
      ),
    },
    {
      key: 'msgResponseFun',
      label: '构造返回体',
      children: (
        <div>
          <span>function returnMsgResponse(arguments) &#123;</span>
          <br />
          <span>
            {
              '//返回消息转换，注意：一定要返回JSON对象，arguments[0]：待转换消息，arguments[1]：editorUi;'
            }
          </span>
          <Code
            isView={false}
            code={responseCode}
            // visible={visible && activeKey === 'msgResponseFun'}
            id={'response'}
            onChange={(v) => {
              setResponseCode(v)
            }}
          />
          &#125;
        </div>
      ),
    },
  ]

  return (
    <Modal
      open={visible}
      onOk={onOk}
      onCancel={onCancel}
      title={'设置数据源'}
      width={900}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        labelCol={{
          span: 4,
        }}
        wrapperCol={{
          span: 20,
        }}
        onFinish={(v) => {
          let slaveUrls = JSON.stringify({
            ...v,
            source: 'mqtt',
            msgBodyFun: bodyCode || '',
            msgResponseFun: responseCode || '',
            ...defaultObj,
          })
          slaveUrls = encodeURIComponent(slaveUrls)
          onFinish({
            slaveUrl: slaveUrls,
            id,
          })
        }}
        style={{ margin: 'auto', padding: '0px 100px' }}
      >
        <Form.Item name={['source']} label={'数据源类型'} colon={false}>
          MQTT
        </Form.Item>

        <Row>
          <Col span={24}>
            <Form.Item
              name={['mqttUrl']}
              label="连接地址"
              extra="注：测试mqtt服务地址为：ws://121.40.16.189:8083/mqtt"
            >
              <Input placeholder="请输入MQTT地址" maxLength={50} showCount />
            </Form.Item>

            <Form.Item name={['mqttClientId']} label="客户端Id">
              <Input placeholder="请输入客户端Id" maxLength={50} showCount />
            </Form.Item>

            <Form.Item name={['mqttUsername']} label="用户名">
              <Input placeholder="请输入用户名" maxLength={50} showCount />
            </Form.Item>

            <Form.Item name={['mqttPassword']} label="密码">
              <Input placeholder="请输入密码" maxLength={50} showCount />
            </Form.Item>
            {/* 
            <div>轮询发送消息</div>

            <Form.Item name={['msgPolling']} label="是否开启">
              <Switch className="action-switch" checkedChildren="开" unCheckedChildren="关" />
            </Form.Item>

            <Form.Item name={['msgCycle']} label="轮询周期" extra="单位：毫秒">
              <InputNumber style={{ width: '100%' }} min={1} step={1} />
            </Form.Item>

            <Form.Item
              name={['msgTopic']}
              label="消息主题"
              extra="注：不填写就是默认主题：topic/client/polling"
            >
              <Input placeholder="请输入消息主题" maxLength={50} showCount />
            </Form.Item> */}

            <Tabs
              defaultActiveKey="msgBody"
              type="card"
              items={items}
              activeKey={activeKey}
              onChange={(v) => {
                setActiveKey(v)
              }}
            />
          </Col>
          {/* <Col span={12}>
            <Tabs
              defaultActiveKey="msgBody"
              type="card"
              items={items}
              activeKey={activeKey}
              onChange={(v) => {
                setActiveKey(v)
              }}
            />
          </Col> */}
        </Row>
      </Form>
    </Modal>
  )
}

export default DataSourceConfigModel
