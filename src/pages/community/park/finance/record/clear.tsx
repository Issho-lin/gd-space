/*
 * @Author: linqibin
 * @Date: 2022-05-05 16:09:41
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-05 18:27:43
 * @Description: 清分
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal, Form, Select } from '@/components'
import { DatePicker } from 'antd'
import { useApi } from '@/hooks'
import { useCallback, useEffect } from 'react'
import type { FormInstanceType } from '@/components/form/type'
import dayjs from 'dayjs'

type PropsType = {
  projectOptions?: OptionsType[]
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  onSuccess?: () => void
}

const ClearForm: React.FC<PropsType> = ({ projectOptions, visible, onCancel, form, onSuccess }) => {
  const { useParkFinanceClearApi } = useApi('ParkFinance')
  const { fetchFinanceClearTime, clearTime, setClearTime, dispatchSaveFinanceClear, confirmLoading } =
    useParkFinanceClearApi()

  const onProjectChange = useCallback(
    (v) => {
      fetchFinanceClearTime({
        projectId: v,
      })
      form.setFieldsValue({
        endTime: undefined,
      })
    },
    [fetchFinanceClearTime, form],
  )

  const onFinish = useCallback(
    (values) => {
      if (!clearTime) {
        return
      }
      const { endTime, projectId } = values
      dispatchSaveFinanceClear(
        {
          projectId,
          startTime: clearTime,
          endTime: dayjs(endTime).format('YYYY/MM/DD HH:mm:ss'),
        },
        onSuccess,
      )
    },
    [clearTime, dispatchSaveFinanceClear, onSuccess],
  )

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setClearTime('')
    }
  }, [form, setClearTime, visible])

  return (
    <Modal open={visible} confirmLoading={confirmLoading} onOk={() => form.submit()} onCancel={onCancel} title="清算">
      <Form
        form={form}
        layout={{
          labelCol: { span: 7 },
          wrapperCol: { span: 17 },
        }}
        onFinish={onFinish}
      >
        <Form.Item
          label="清算项目"
          name="projectId"
          rules={[{ required: true, message: '请选择清算项目' }]}
        >
          <Select
            options={projectOptions}
            onChange={onProjectChange}
            placeholder="请选择清算项目"
            style={{ width: 280 }}
          />
        </Form.Item>
        <Form.Item label="开始时间" name="startTime">
          <span>{clearTime || '--'}</span>
        </Form.Item>
        <Form.Item
          label="结束时间"
          name="endTime"
          rules={[
            { required: true, message: '' },
            {
              validator: (_rules: any, value: any) => {
                if (!value) {
                  return Promise.reject(new Error('请选择结束日期和时间'))
                } else if (dayjs(clearTime).isAfter(value)) {
                  return Promise.reject(new Error('结束时间不能早于开始时间'))
                } else {
                  return Promise.resolve()
                }
              },
            },
          ]}
        >
          <DatePicker
            showTime
            format="YYYY/MM/DD HH:mm:ss"
            placeholder="请选择结束日期和时间"
            style={{ width: 280 }}
          />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default ClearForm
