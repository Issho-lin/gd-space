/*
 * @Author: liuyue
 * @Date: 2023-04-17 15:02:56
 * @LastEditors: liuyue
 * @LastEditTime: 2023-05-08 11:49:04
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Icon, Modal, PreviewImg, Select } from '@/components'
import { Input } from 'antd'
import type { FormInstanceType } from '@/components/form/type'
import { useCallback, useEffect, useMemo } from 'react'
import { useApi } from '@/hooks'
import styles from './work.module.less'
interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  onFinish?: (values: any) => void
  openData: any
}

const ForwardToWork: React.FC<IP> = ({ visible, onCancel, form, onFinish, openData }) => {
  const { useWorkOrderTemplateApi } = useApi('Work')
  const { workOrderTemplateList, fetchWorkOrderTemplateList } = useWorkOrderTemplateApi()

  useEffect(() => {
    fetchWorkOrderTemplateList({ pageNum: 1, pageSize: 100000000, businessType: 1 })
  }, [fetchWorkOrderTemplateList])

  const workOrderTemplateOptipns = useMemo(() => {
    return workOrderTemplateList.map((item: any) => ({
      label: item.tempName,
      value: item.id,
    }))
  }, [workOrderTemplateList])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    }
  }, [form, visible])

  const handleFinish = useCallback(
    (values: any) => {
      onFinish?.({
        ...values,
      })
    },
    [onFinish],
  )

  return (
    <Modal
      title="转发工单"
      visible={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      width={600}
    >
      <Form form={form} style={{ paddingRight: 30 }} onFinish={handleFinish}>
        <Form.Item
          label="工单模板"
          name="workOrderTemplateId"
          rules={[{ required: true, message: '请选择工单模板' }]}
        >
          <Select
            placeholder="请选择项目名称"
            options={workOrderTemplateOptipns}
            onChange={() => {
              form.setFieldsValue({
                tempContent: workOrderTemplateList.filter(
                  (item: any) => item.id === form.getFieldValue('workOrderTemplateId'),
                )[0]?.tempContent,
              })
            }}
          />
        </Form.Item>
        <Form.Item label="工单内容" name="tempContent" rules={[{ required: false }]}>
          <Input.TextArea
            rows={6}
            placeholder="请输入工单内容"
            maxLength={200}
            style={{ width: 390 }}
            disabled
          />
        </Form.Item>
        <Form.Item label="照片" name="picUrl">
          {openData?.alarmPicUrl && openData?.alarmPicUrl instanceof Array
            ? openData?.alarmPicUrl?.map((msg: any, i: any) => {
                return (
                  // eslint-disable-next-line react/no-array-index-key
                  <div className={styles.msgs} key={i}>
                    {!!msg ? (
                      <PreviewImg src={msg} width={107} height={77} />
                    ) : (
                      <Icon name="pic" color="#D3E9FB" size={20} />
                    )}
                  </div>
                )
              })
            : '--'}
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default ForwardToWork
