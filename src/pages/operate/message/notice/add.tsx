/*
 * @Author: liuyue
 * @Date: 2023-04-11 14:47:59
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 09:33:41
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { Input } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import styles from './add.module.less'
import FormatInput from '@/components/form/formatInput'

interface IP {
  visible: boolean
  form: FormInstanceType
  onCancel?: () => void
  onFinish?: (values: any) => void
  workTemplateOption: any[]
  editData?: any
  confirmLoading?: boolean
}

const AddForm: React.FC<IP> = ({
  visible,
  form,
  onCancel,
  onFinish,
  workTemplateOption,
  editData,
  confirmLoading
}) => {
  const { useWorkOrderTemplateApi } = useApi('Work')
  const { messageSceneParameterList, fetchSceneParameterList } = useWorkOrderTemplateApi()

  useEffect(() => {
    fetchSceneParameterList()
  }, [fetchSceneParameterList])

  const [tempContent, setTempContent] = useState('')
  const [tempValContent, setTempValContent] = useState('')
  const [parameterShow, setParameterShow] = useState(true)

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setTempContent('')
      setParameterShow(true)
    } else {
      if (editData?.tempDescription) {
        setTempContent(editData?.tempDescription || '')
        form.setFieldsValue({ tempContent: editData?.tempDescription || '' })
      }
    }
  }, [editData, form, visible])

  const onFormFinish = useCallback(
    (values) => {
      if (onFinish) {
        onFinish({ ...values, tempContent: tempValContent, tempDescription: tempContent })
      }
    },
    [onFinish, tempContent, tempValContent],
  )

  useEffect(() => {
    //根据messageSceneParameterList去处理${}中的内容，label变成value，并赋值给TempValContent
    const v = tempContent.replace(/\$\{([^}]*)\}/g, function (match, key) {
      const item: any = messageSceneParameterList.find((items: any) => items.label === key)
      return item ? '${' + item.value + '}' : match
    })
    setTempValContent(v)
  }, [messageSceneParameterList, tempContent])

  return (
    <Modal
      title="创建通知模板"
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      className={styles.addTemp}
      confirmLoading={confirmLoading}
    >
      <Form
        style={{ paddingLeft: 50 }}
        form={form}
        onFinish={onFormFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 20 } }}
        layoutMode={'vertical'}
      >
        <Form.Item label="消息类型" name="typeId" rules={[{ required: true }]}>
          <Select options={workTemplateOption} placeholder="请选择消息类型" />
        </Form.Item>
        <Form.Item label="模板名称" name="tempName" rules={[{ required: true }]}>
          <FormatInput placeholder="请输入模板名称" maxLength={50} form={form as any} name="tempName" />
        </Form.Item>
        <Form.Item label="模板内容" name="tempContent" rules={[{ required: true }]}>
          <div
            style={{ textAlign: 'right' }}
            className={styles.right}
            onClick={() => setParameterShow(!parameterShow)}
          >
            <a>{parameterShow ? '收起参数' : '引用参数'}</a>
          </div>
          <Input.TextArea
            rows={6}
            placeholder="如，设备告警提醒:${spatialPosition}，变量以${变量名}的方式传入"
            maxLength={300}
            value={tempContent}
            onChange={(v) => {
              setTempContent(v.target.value)
              form.setFieldsValue({ tempContent: v.target.value })
            }}
          />
          {parameterShow && (
            <div className={styles.pamarate}>
              {messageSceneParameterList.map((items: any) => {
                return (
                  <div
                    className={styles.item}
                    onClick={() => {
                      const v = tempContent + '${' + items.label + '}'
                      setTempContent(v)
                      form.setFieldsValue({ tempContent: v })
                    }}
                    key={items.value}
                  >
                    {items.label}
                  </div>
                )
              })}
            </div>
          )}
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddForm
