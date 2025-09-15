/*
 * @Author: liuyue
 * @Date: 2023-04-11 14:47:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 14:26:11
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select, SubTitle, Table } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { useUserStore } from '@store/user'
import { Input } from 'antd'
import { useEffect, useState } from 'react'
// import { useModel } from 'umi'

interface IP {
  visible: boolean
  form: FormInstanceType
  onCancel?: () => void
  onFinish?: (values: any) => void
  deviceId?: string
  confirmLoading: boolean
}

const columns = [
  {
    key: 'alarmTime',
    title: '告警时间',
  },
  {
    key: 'defenceName',
    title: '防区',
  },
  {
    key: 'alarmTypeName',
    title: '报警类型',
  },
  {
    key: 'alarmDesc',
    title: '报警描述',
  },
]

const CloseAlarm: React.FC<IP> = ({
  visible,
  form,
  onCancel,
  onFinish,
  deviceId,
  confirmLoading,
}) => {
  const userInfo = useUserStore((state) => state.userInfo)
  const { useFetchConstantsApi } = useApi('Common')
  const { constants, fetchConstants } = useFetchConstantsApi()

  const {
    InvadeAlarm: { useInvadeAlarmApi },
  } = useApi('Integration')
  const { fetchInvadeAlarmList, alarmList, total, loading } = useInvadeAlarmApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    if (!visible || !deviceId) {
      return
    }
    fetchInvadeAlarmList({
      ...page,
      deviceId,
      handlingStatus: 1,
    })
  }, [deviceId, fetchInvadeAlarmList, page, visible])

  useEffect(() => {
    fetchConstants({ constantsType: 'platform.fire_alarm_reasons' })
  }, [fetchConstants])

  const [alarmReasonType, setAlarmReasonType] = useState('')

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setAlarmReasonType('')
      setPage((p) => ({
        ...p,
        pageNum: 1,
      }))
    } else {
      form.setFieldsValue({
        name: userInfo?.realName,
        fireAlarmReasons: constants ? constants[0]?.code : undefined,
      })
    }
  }, [constants, form, userInfo, visible])

  return (
    <Modal
      title="消警"
      open={visible}
      onCancel={onCancel}
      width={800}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
      centered
    >
      <Form
        form={form}
        onFinish={onFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 14 } }}
      >
        <Form.Item label="操作人" name="name" rules={[{ required: false }]}>
          <Input placeholder="请输入操作人" maxLength={50} disabled />
        </Form.Item>

        <Form.Item label="消警原因" required>
          <Form.Item
            label=""
            name="fireAlarmReasons"
            rules={[{ required: true, message: '请选择消警原因' }]}
          >
            <Select
              options={constants?.map((item) => ({
                value: item.code,
                label: item.name,
              }))}
              placeholder="请选择消警原因"
              onChange={(value) => {
                setAlarmReasonType(value)
              }}
            />
          </Form.Item>
          {alarmReasonType === '4' && (
            <Form.Item
              name="fireAlarmReasonsDesc"
              label=""
              rules={[{ required: true, message: '请输入消警原因' }]}
            >
              <Input placeholder="消警原因" maxLength={50} />
            </Form.Item>
          )}
        </Form.Item>

        <Form.Item label="消警说明" name="fireAlarmReasonsRemak" rules={[{ required: true }]}>
          <Input.TextArea rows={6} placeholder="消警说明" maxLength={300} />
        </Form.Item>
      </Form>
      <SubTitle style={{ marginTop: 20, marginBottom: 10 }}>待消警列表</SubTitle>
      <Table
        order
        rowKey="id"
        columns={columns}
        dataSource={alarmList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
    </Modal>
  )
}
export default CloseAlarm
