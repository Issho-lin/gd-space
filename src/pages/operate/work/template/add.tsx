/*
 * @Author: liuyue
 * @Date: 2023-04-11 14:47:59
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-21 16:15:57
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Modal, Select } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { useApi } from '@/hooks'
import { Input } from 'antd'
import { useEffect, useState } from 'react'
import styles from './add.module.less'
import FormatInput from '@/components/form/formatInput'

interface IP {
  visible: boolean
  form: FormInstanceType
  onCancel?: () => void
  onFinish?: (values: any) => void
  workTemplateOption: any[]
  confirmLoading?: boolean
}

const AddForm: React.FC<IP> = ({ visible, form, onCancel, onFinish, workTemplateOption, confirmLoading }) => {
  const { useWorkOrderTemplateApi } = useApi('Work')
  const { sceneParameterList, fetchSceneParameterList } = useWorkOrderTemplateApi()

  useEffect(() => {
    fetchSceneParameterList()
  }, [fetchSceneParameterList])

  // const [tempContent, setTempContent] = useState<any>('')
  const [tempDescription, setTempDescription] = useState<string>('')
  const [parameterShow, setParameterShow] = useState(true)

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      // setTempContent('')
      setTempDescription('')
      setParameterShow(true)
    } else {
      // setTempContent(form.getFieldsValue()?.tempContent || '')
      setTempDescription(form.getFieldsValue()?.tempDescription || '')
    }
  }, [form, visible])

  useEffect(() => {
    //根据messageSceneParameterList去处理${}中的内容，label变成value，并赋值给TempValContent
    const tempContent = tempDescription.replace(/\$\{([^}]*)\}/g, function (match, key) {
      const item: any = sceneParameterList.find((items: any) => items.name === key)
      return item ? '${' + item.code + '}' : match
    })
    form.setFieldsValue({
      tempContent,
    })
  }, [form, sceneParameterList, tempDescription])

  return (
    <Modal
      title="创建工单模板"
      open={visible}
      onCancel={onCancel}
      onOk={() => form.submit()}
      className={styles.addTemp}
      confirmLoading={confirmLoading}
    >
      <Form
        style={{ paddingLeft: 50 }}
        form={form}
        onFinish={onFinish}
        layout={{ labelCol: { span: 6 }, wrapperCol: { span: 20 } }}
        layoutMode={'vertical'}
      >
        <Form.Item label="工单类型" name="typeId" rules={[{ required: true }]}>
          <Select options={workTemplateOption} placeholder="请选择工单类型" />
        </Form.Item>
        <Form.Item label="模板名称" name="tempName" rules={[{ required: true }]}>
          <FormatInput placeholder="请输入模板名称" maxLength={50} form={form as any} name="tempName" />
        </Form.Item>
        <Form.Item name="tempContent" style={{ display: 'none' }}>
          <Input.TextArea />
        </Form.Item>
        <Form.Item label="模板内容" name="tempDescription" rules={[{ required: true }]}>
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
            value={tempDescription}
            onChange={(v) => {
              setTempDescription(v.target.value)
              form.setFieldsValue({ tempDescription: v.target.value })
            }}
          />
          {parameterShow && (
            <div className={styles.pamarate}>
              {sceneParameterList.map((items: any) => {
                return (
                  <div
                    className={styles.item}
                    onClick={() => {
                      const v = tempDescription + '${' + items.name + '}'
                      // const c = tempContent + '${' + items.code + '}'
                      setTempDescription(v)
                      // setTempContent(c)
                      form.setFieldsValue({ tempDescription: v })
                    }}
                    key={items.code}
                  >
                    {items.name}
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
