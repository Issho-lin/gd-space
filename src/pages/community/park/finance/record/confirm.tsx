/*
 * @Author: linqibin
 * @Date: 2022-05-05 17:08:02
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-06 10:39:32
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo } from 'react'
import { Modal, Form } from '@/components'
import { ConfirmFormData } from './const'
import { Input } from 'antd'
import { useApi } from '@/hooks'
import styles from './confirm.module.less'
import type { FormInstanceType, FormLayoutType } from '@/components/form/type'

type PropsType = {
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  onSuccess?: () => void
  id?: number
  type?: 'all' | 'card' | 'temp'
  layout?: FormLayoutType
}

const ConfirmForm: React.FC<PropsType> = ({
  visible,
  onCancel,
  form,
  onSuccess,
  id,
  type = 'all',
  layout,
}) => {
  const { useParkFinanceAuditApi } = useApi('ParkFinance')
  const { dispatchConfirmFinanceAudit, dispatchConfirmCardAudit, dispatchConfirmTempAudit } =
    useParkFinanceAuditApi()
  const onFinish = useCallback(
    (values) => {
      if (!id) {
        return
      }
      const { repairAmount } = values
      let dispatch = dispatchConfirmFinanceAudit
      if (type === 'card') {
        dispatch = dispatchConfirmCardAudit
      } else if (type === 'temp') {
        dispatch = dispatchConfirmTempAudit
      }
      dispatch.run(
        {
          id,
          repairAmount,
        },
        onSuccess,
      )
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [id, onSuccess, type],
  )

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const confirmLoading = useMemo(() => {
    if (type === 'card') {
      return dispatchConfirmCardAudit.loading
    } else if (type === 'temp') {
      return dispatchConfirmTempAudit.loading
    }
    return dispatchConfirmFinanceAudit.loading
  }, [
    dispatchConfirmCardAudit.loading,
    dispatchConfirmFinanceAudit.loading,
    dispatchConfirmTempAudit.loading,
    type,
  ])

  return (
    <Modal
      open={visible}
      title="财务稽核"
      width={460}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
    >
      <Form
        form={form}
        data={ConfirmFormData}
        className={styles['confirm-form']}
        layout={layout}
        onFinish={onFinish}
      >
        <Form.Item
          name="repairAmount"
          label="实交金额"
          rules={[
            { required: true, message: '' },
            {
              validator: (_rules: any, value: any) => {
                if (!value && value !== 0) {
                  return Promise.reject(new Error('请输入实交金额'))
                } else if (+value !== +form.getFieldValue('differenceAmount')) {
                  return Promise.reject(new Error('请确保实交金额与应交金额一致'))
                } else {
                  return Promise.resolve()
                }
              },
            },
          ]}
        >
          <Input prefix="￥" style={{ width: 210 }} placeholder="请输入实交金额" />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default ConfirmForm
