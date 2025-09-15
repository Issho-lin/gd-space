/*
 * @Author: liuyue
 * @Date: 2024-10-11 11:23:43
 * @LastEditors: liuyue
 * @LastEditTime: 2024-10-11 16:46:34
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect } from 'react'
import { Form, Select, Input, Button } from 'antd'
import { Modal } from '@/components'
import type { FormInstance } from 'antd/lib/form'
import styles from './form.module.less'
import { MinusCircleOutlined, PlusOutlined } from '@ant-design/icons'
import { useTranslation } from 'react-i18next'
export const AddForm: React.FC<{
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
  useEffect(() => {
    if (showModal) {
      form?.setFieldsValue({
        projectBusinessRequests: [{}],
      })
    }
  }, [form, showModal])

  // 手机号码验证正则表达式
  const phoneRegex = /^1[3-9]\d{9}$/
  return (
    <Modal open={showModal} width={740} title={t('$新增周边配套$')} onOk={onOk} onCancel={onCancel}>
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

          <Form.List name="projectBusinessRequests">
            {(fields, { add, remove }) => (
              <>
                {fields.map(({ key, name, ...restField }, index) => (
                  <div key={key} className={styles.businessItem}>
                    <div className={styles.title}>
                      <span>
                        {t('$商户$')}
                        {index + 1}{' '}
                      </span>
                      {fields.length !== 1 && (
                        <MinusCircleOutlined
                          className={styles['delete-icon']}
                          onClick={() => remove(name)}
                        />
                      )}
                    </div>
                    <Form.Item
                      {...restField}
                      name={[name, 'businessName']}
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
                      {...restField}
                      name={[name, 'telephone']}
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
                      {...restField}
                      name={[name, 'address']}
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
                  </div>
                ))}
                <Form.Item
                  labelCol={{
                    span: 0,
                  }}
                  wrapperCol={{
                    span: 24,
                  }}
                >
                  <Button type="dashed" onClick={() => add()} block icon={<PlusOutlined />}>
                    {t('$添加$')}
                  </Button>
                </Form.Item>
              </>
            )}
          </Form.List>
        </Form>
      </div>
    </Modal>
  )
}
