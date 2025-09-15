/*
 * @Author: liuyue
 * @Date: 2024-11-29 09:00:52
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-10 16:22:25
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import Code from '@/components/code'
import { Modal } from '@components'
import { Button, Form } from 'antd'
import { useEffect, useState } from 'react'

const DataSimulationModel: React.FC<{
  onFinish: (values: any) => void
  form?: any
  onOk?: () => void
  onCancel: () => void
  visible: boolean
  id?: any
  confirmLoading?: boolean
}> = ({ onFinish, form, onOk, onCancel, visible, id, confirmLoading }) => {
  const [msgCode, setMsgCode] = useState('')

  useEffect(() => {
    if (visible) {
      setMsgCode('{"a1":0,"a2":"hei"}')

      form.setFieldsValue({ json: '{"a1":0,"a2":"hei"}' })
    }
  }, [form, visible])

  return (
    <Modal
      open={visible}
      onOk={onOk}
      onCancel={onCancel}
      title={'模拟数据'}
      width={800}
      confirmLoading={confirmLoading}
      centered
      footer={[
        <Button key="back" onClick={onCancel}>
          取消
        </Button>,
        <Button key="primary" type="primary" onClick={() => form.submit()}>
          发送
        </Button>,
      ]}
    >
      {/* <div>注意，使用此功能时，组态数据源类型必须是mqtt或websocket</div> */}
      <Form
        form={form}
        labelCol={{
          span: 4,
        }}
        wrapperCol={{
          span: 16,
        }}
        onFinish={() => {
          onFinish({ recordId: id, type: 'mqtt', json: msgCode })
        }}
        style={{ margin: 'auto' }}
      >
        <Form.Item name={['type']} label={'消息类型'} colon={false}>
          MQTT
        </Form.Item>

        <Form.Item name={['json']} label="消息内容">
          <Code
            isView={false}
            code={msgCode}
            visible={visible}
            id={'msgContent'}
            onChange={(v) => {
              setMsgCode(v)
            }}
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}

export default DataSimulationModel
