/*
 * @Author: liuyue
 * @Date: 2024-10-11 11:23:43
 * @LastEditors: liuyue
 * @LastEditTime: 2024-10-11 18:02:50
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback } from 'react'
import { Form, Select, Input } from 'antd'
import { Modal } from '@/components'
import type { FormInstance } from 'antd/lib/form'
import styles from './form.module.less'
import { useTranslation } from 'react-i18next'
export const EditForm: React.FC<{
  form?: FormInstance
  onFinish?: (values: any) => void
  onOk?: () => void
  onCancel?: () => void
  showModal: boolean
  proBusSelOp?: any
}> = ({ form, onFinish, showModal, onOk, onCancel, proBusSelOp }) => {
  const { t } = useTranslation('platform')
  const handleFinish = useCallback(
    (values) => {
      console.log(values)
      onFinish?.({
        ...values,
      })
    },
    [onFinish],
  )

  // 手机号码验证正则表达式
  const phoneRegex = /^1[3-9]\d{9}$/
  return (
    <Modal open={showModal} width={740} title={t('$编辑周边配套$')} onOk={onOk} onCancel={onCancel}>
      <div className={styles['business-form']}>
        <Form
          form={form}
          labelCol={{
            span: 4,
          }}
          wrapperCol={{
            span: 20,
          }}
          onFinish={handleFinish}
        >
          <Form.Item
            name={'businessName'}
            label={t('$商家名称$')}
            rules={[
              {
                required: true,
                message: t('$请输入商家名称$'),
              },
            ]}
          >
            <Input placeholder={t('$请输入商家名称$')} maxLength={32} showCount />
          </Form.Item>
          <Form.Item
            name={'telephone'}
            label={t('$联系电话$')}
            rules={[
              {
                required: true,
                message: t('$请输入联系电话$'),
              },
              {
                pattern: phoneRegex,
                message: t('$请输入有效的手机号码$'),
              },
            ]}
          >
            <Input placeholder={t('$请输入联系电话$')} />
          </Form.Item>
          <Form.Item
            name={'address'}
            label={t('$地址$')}
            rules={[
              {
                required: true,
                message: t('$请输入地址$'),
              },
            ]}
          >
            <Input placeholder={t('$请输入地址$')} maxLength={64} showCount />
          </Form.Item>

          <Form.Item
            name="constantsValue"
            label={t('$配套类型$')}
            rules={[
              {
                required: true,
                message: t('$请选择配套类型$'),
              },
            ]}
          >
            <Select
              style={{
                width: '100%',
              }}
              placeholder={t('$请选择配套类型$')}
              fieldNames={{
                label: 'name',
                value: 'value',
              }}
              options={proBusSelOp}
            />
          </Form.Item>
        </Form>
      </div>
    </Modal>
  )
}
