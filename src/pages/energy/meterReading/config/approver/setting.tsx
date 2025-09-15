/*
 * @Author: linqibin
 * @Date: 2024-08-14 11:26:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-05 10:40:06
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, Select } from '@components'
import { Divider, Form, type FormInstance } from 'antd'
import UserSelect from './user'
import { useProjectStore } from '@store/projects'
import { useEffect } from 'react'

type User = { id: number; name: string; type: string }

export type FieldProps = {
  projectId: number
  projectName?: string
  publicTaskPoolDispatcher: User[]
  publicTaskPoolHandler: User[]
  taskApprover: User[]
}
interface IProps {
  visible: boolean
  id?: number
  onClose: () => void
  form: FormInstance
  onFinish: (values: any) => void
}

const SettingModal: React.FC<IProps> = ({ visible, onClose, form, onFinish, id }) => {
  const projectList = useProjectStore((state) => state.projectList)

  const projectId = Form.useWatch('projectId', form)

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const onSubmit = (data: FieldProps) => {
    const projectName = projectList.find((item) => item.value === data.projectId)?.label
    onFinish({
      ...data,
      projectName,
      publicTaskPoolDispatcher: JSON.stringify(
        data.publicTaskPoolDispatcher.map((item) => ({
          userId: `${item.id}`,
          userName: item.name,
          type: item.type,
        })),
      ),
      publicTaskPoolHandler: JSON.stringify(
        data.publicTaskPoolHandler.map((item) => ({
          userId: `${item.id}`,
          userName: item.name,
          type: item.type,
        })),
      ),
      taskApprover: JSON.stringify(
        data.taskApprover.map((item) => ({
          userId: `${item.id}`,
          userName: item.name,
          type: item.type,
        })),
      ),
    })
  }

  return (
    <Modal
      open={visible}
      width={800}
      onOk={() => form.submit()}
      onCancel={onClose}
      title="处理人权限设置"
      forceRender={false}
    >
      <Form form={form} labelCol={{ span: 6 }} wrapperCol={{ span: 14 }} onFinish={onSubmit}>
        <Form.Item
          label="项目名称"
          name="projectId"
          rules={[{ required: true, message: '请选择项目' }]}
        >
          <Select disabled={!!id} options={projectList} />
        </Form.Item>
        <Divider type="horizontal" />
        <Form.Item
          label="公共任务池派单人"
          name="publicTaskPoolDispatcher"
          rules={[{ required: true, message: '请选择公共任务池派单人' }]}
        >
          <UserSelect disabled={!projectId} projectId={projectId} />
        </Form.Item>
        <Divider type="horizontal" />
        <Form.Item
          label="公共任务池处理人"
          name="publicTaskPoolHandler"
          rules={[{ required: true, message: '请选择公共任务池处理人' }]}
        >
          <UserSelect disabled={!projectId} projectId={projectId} />
        </Form.Item>
        <Divider type="horizontal" />
        <Form.Item
          label="任务审核人"
          name="taskApprover"
          rules={[{ required: true, message: '请选择任务审核人' }]}
        >
          <UserSelect disabled={!projectId} projectId={projectId} />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default SettingModal
