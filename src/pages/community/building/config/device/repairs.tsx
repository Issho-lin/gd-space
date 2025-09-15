/*
 * @Author: linqibin
 * @Date: 2022-05-17 15:16:37
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-30 16:21:53
 * @Description: 报修
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect } from 'react'
import { Modal, Form } from '@/components'
import { repairsFormData } from './const'
import dayjs from 'dayjs'
import styles from './repairs.module.less'
import type { FormInstanceType } from '@/components/form/type'

type PropsType = {
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  onSubmit?: (v: any) => void
}

const Repairs: React.FC<PropsType> = ({ visible, onCancel, form, onSubmit }) => {
  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const onFinish = useCallback(
    (values) => {
      const keys = ['projectId', 'projectName', 'deviceId']
      const [projectId, projectName, deviceId] = keys.map((key) => {
        return form.getFieldValue(key)
      })
      onSubmit?.({
        ...values,
        projectId,
        projectName,
        deviceId,
        time: dayjs(values.time).format('YYYY-MM-DD HH:mm:ss'),
      })
    },
    [form, onSubmit],
  )
  return (
    <Modal
      visible={visible}
      title="故障报修"
      width={608}
      onCancel={onCancel}
      onOk={() => form.submit()}
      className="building-device-repairs-modal"
    >
      <div className={styles.desc}>需要紧急处理的工单，请拨打24小时服务电话，联系人工客服！</div>
      <Form
        form={form}
        data={repairsFormData}
        width="68%"
        style={{ margin: 'auto' }}
        onFinish={onFinish}
        layout={{ labelCol: { span: 5 }, wrapperCol: { span: 18 } }}
      />
    </Modal>
  )
}
export default Repairs
