/*
 * @Author: linqibin
 * @Date: 2023-06-30 09:29:23
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-26 16:49:22
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import { useApi, useLocation } from '@/hooks'
import { useEffect, useMemo } from 'react'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: (values: any) => void
  procInstId?: string
  taskId?: string
  confirmLoading?: boolean
}

const ForwardOrder: React.FC<IP> = ({ visible, onCancel, onOk, taskId, procInstId, confirmLoading }) => {
  const { query } = useLocation()

  const {
    WorkOrderProcess: { useEmployeeUser, useFowardUser },
  } = useApi('Facility')

  const { getEmployeeUser, employeeUser } = useEmployeeUser()

  const { getForwardUser, forwardUser } = useFowardUser()

  useEffect(() => {
    if (!visible) {
      return
    }
    if (!query?.projectId) {
      return
    }
    getEmployeeUser({
      projectId: +query.projectId,
    })
  }, [getEmployeeUser, query.projectId, visible])

  useEffect(() => {
    if (!visible) {
      return
    }
    if (!query?.projectId || !procInstId || !taskId) {
      return
    }
    getForwardUser({
      projectId: +query.projectId,
      procInstId,
      taskId,
    })
  }, [getForwardUser, procInstId, query.projectId, taskId, visible])

  const [form] = Form.useForm()

  const onSubmit = (data: any) => {
    onOk?.(employeeUser.find((item) => item.userId === data.id))
  }

  const userList = useMemo(() => {
    if (forwardUser?.length === 0) {
      return employeeUser
    }
    return forwardUser
  }, [employeeUser, forwardUser])

  return (
    <Modal title="派单" open={visible} onCancel={onCancel} onOk={() => form.submit()} confirmLoading={confirmLoading}>
      <Form
        form={form}
        layoutMode="vertical"
        onFinish={onSubmit}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 24 } }}
      >
        <Form.Item name="id" label="选择转交人" rules={[{ required: true }]}>
          <Select style={{ width: '100%' }}>
            {userList.map((item) => (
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
export default ForwardOrder
