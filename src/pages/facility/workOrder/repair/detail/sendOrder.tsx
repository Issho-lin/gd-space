/*
 * @Author: linqibin
 * @Date: 2023-06-29 10:55:07
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-20 17:42:57
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import { useApi, useLocation } from '@/hooks'
import { useEffect } from 'react'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: (values: any) => void
  confirmLoading?: boolean
}

const SendOrder: React.FC<IP> = ({ visible, onCancel, onOk, confirmLoading }) => {
  const { query } = useLocation()

  const {
    WorkOrderProcess: { useEmployeeUser },
  } = useApi('Facility')

  const { getEmployeeUser, employeeUser } = useEmployeeUser()

  useEffect(() => {
    if (!query?.projectId || !visible) {
      return
    }
    getEmployeeUser({
      projectId: +query.projectId,
    })
  }, [getEmployeeUser, query.projectId, visible])

  const [form] = Form.useForm()

  const onSubmit = (data: any) => {
    onOk?.(employeeUser.filter((item) => item.userId === data.id))
  }

  return (
    <Modal title="派单" open={visible} onCancel={onCancel} onOk={() => form.submit()} confirmLoading={confirmLoading}>
      <Form
        form={form}
        layoutMode="vertical"
        onFinish={onSubmit}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 24 } }}
      >
        <Form.Item name="id" label="与客户联系上门" rules={[{ required: true }]}>
          <Select style={{ width: '100%' }}>
            {employeeUser.map((item) => (
              <Select.Option key={item.userId} value={item.userId}>
                {item.userName}
              </Select.Option>
            ))}
          </Select>
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default SendOrder
