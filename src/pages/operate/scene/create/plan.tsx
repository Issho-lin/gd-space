/*
 * @Author: linqibin
 * @Date: 2023-04-18 14:41:24
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 16:17:25
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Modal, Select } from '@/components'
import { useApi, useLocation } from '@hooks'
import { type FormInstance, Form } from 'antd'
import { useEffect } from 'react'

interface IP {
  visible: boolean
  onCancel?: () => void
  form?: FormInstance
  onSubmit?: (value: any) => void
}

const Plan: React.FC<IP> = ({ visible, onCancel, form, onSubmit }) => {
  const { query } = useLocation<{ projectId: number }>()
  // 关闭弹窗，重置表单
  useEffect(() => {
    if (!visible) {
      form?.resetFields()
    }
  }, [form, visible])

  const {
    DispatchLibrary: { useLibListApi },
    DispatchEmergency: { useEmergencyPlanApi },
  } = useApi('Dispatch')
  const { getPlanLibraryList, libList } = useLibListApi()
  const { getReservePlan, planList } = useEmergencyPlanApi()

  useEffect(() => {
    if (visible && query.projectId) {
      getPlanLibraryList({ projectId: query.projectId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.projectId, visible])

  const libId = Form.useWatch('libId', form)

  useEffect(() => {
    if (libId) {
      getReservePlan({ libId })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [libId])

  // 表单提交
  const onFinish = (value: any) => {
    const libName = libList.find((item) => item.value === value.libId)?.label
    const reserveName = planList.find((item) => item.value === value.reserveId)?.label
    onSubmit?.({
      ...value,
      libName,
      reserveName,
    })
    onCancel?.()
  }
  return (
    <Modal
      open={visible}
      width={640}
      title="预案配置"
      onCancel={onCancel}
      onOk={() => form?.submit()}
    >
      <Form form={form} onFinish={onFinish} labelCol={{ span: 6 }} wrapperCol={{ span: 14 }}>
        <Form.Item
          name="libId"
          label="预案库"
          rules={[{ required: true, message: '请选择预案库' }]}
        >
          <Select
            options={libList}
            placeholder="请选择预案库"
            onChange={() => {
              form?.resetFields(['reserveId'])
            }}
          />
        </Form.Item>
        <Form.Item
          name="reserveId"
          label="预案"
          rules={[{ required: true, message: '请选择预案' }]}
        >
          <Select options={planList} placeholder="请选择预案" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default Plan
