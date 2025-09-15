/*
 * @Author: linqibin
 * @Date: 2023-06-30 10:00:34
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-12 16:20:37
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, Icon, Select, Modal } from '@/components'
import { useApi } from '@/hooks'
import type { FormInstance } from 'antd'
import { Col, Input, Row, Space, Tooltip, Typography } from 'antd'
import dayjs from 'dayjs'
import { useEffect, useState } from 'react'
import cx from 'classnames'
import Rule from './rule'
import { Regs } from '@/utils/check'

interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstance
  onFinish?: (value: any) => void
  id?: number
  confirmLoading?: boolean
}

const AddCodeRule: React.FC<IP> = ({ visible, onCancel, form, onFinish, id, confirmLoading }) => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const {
    WorkOrderType: { useWorkOrderTypeList },
  } = useApi('Facility')
  const { workOrderTypeList } = useWorkOrderTypeList()

  const [preview, setPreview] = useState('')

  const onChangeRule = (v: string) => {
    const rules = JSON.parse(v)
    const values = rules.map((item: any) => {
      const key = Object.keys(item)[0]
      const value = Object.values(item)[0] as string
      if (key === 'serial') {
        if (isNaN(+value) || +value < 0) {
          return ''
        }
        return new Array(+value > 10 ? 10 : +value).fill(0).join('')
      }
      if (key === 'time') {
        if (value === 'Y-M') {
          return dayjs().format('YYYYMM')
        } else {
          return dayjs().format('YYYYMMDD')
        }
      }
      return value
    })
    setPreview(values.join(''))
  }

  const [validate, setValidate] = useState(false)

  const handleFinish = (values: any) => {
    const projectName = projectOptions.find((item) => item.value === values.projectId)?.label
    const workTypeName = workOrderTypeList.find(
      (item) => item.typeCode === values.workTypeCode,
    )?.typeName
    onFinish?.({
      ...values,
      projectName,
      workTypeName,
      preview,
      id,
    })
  }

  useEffect(() => {
    if (!visible) {
      form.resetFields()
      setValidate(false)
    } else {
      const _preview = form.getFieldValue('preview')
      setPreview(_preview)
    }
  }, [form, visible])

  const validator = (_: any, value: string) => {
    if (!value) {
      return Promise.reject(new Error(''))
    }

    const rules = JSON.parse(value)
    let error = false
    for (const item of rules) {
      const key = Object.keys(item)[0]
      const v = Object.values(item)[0] as string
      if (key === 'serial' && v === '') {
        error = true
        break
      }
      if (key === 'final' && !Regs.enNum.test(v)) {
        error = true
        break
      }
    }
    console.log(error)
    if (error) {
      return Promise.reject(new Error(''))
    }
    return Promise.resolve()
  }

  useEffect(() => {
    if (visible) {
      const _preview = form.getFieldValue('preview')
      console.log(_preview)
      setPreview(_preview)
    }
  }, [form, visible])

  return (
    <Modal
      open={visible}
      width={820}
      title={id ? '编辑工单编码规则' : '新增工单编码规则'}
      onCancel={onCancel}
      onOk={() => {
        form.submit()
        setValidate(true)
      }}
      confirmLoading={confirmLoading}
    >
      <Form
        layoutMode="vertical"
        layout={{ labelCol: { span: 24 }, wrapperCol: { span: 24 } }}
        style={{ padding: '0 20px' }}
        form={form}
        onFinish={handleFinish}
      >
        <Row gutter={24}>
          <Col span={12}>
            <Form.Item label="适用项目" name="projectId" rules={[{ required: true }]}>
              <Select options={projectOptions} placeholder="请选择适用项目" disabled={!!id} />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item label="工单类型" name="workTypeCode" rules={[{ required: true }]}>
              <Select placeholder="请选择工单类型" disabled={!!id}>
                {workOrderTypeList.map((item) => (
                  <Select.Option key={item.typeCode} value={item.typeCode}>
                    {item.typeName}
                  </Select.Option>
                ))}
              </Select>
            </Form.Item>
          </Col>
        </Row>
        <Form.Item
          label={
            <Row justify="space-between" style={{ width: 680 }}>
              <Space>
                <span>规则</span>
                <Tooltip title="规则可拖动排序">
                  <Typography.Link href="#API">
                    <Icon name="help1" color="#4f7aff" />
                  </Typography.Link>
                </Tooltip>
              </Space>
              <span>预览编号释义：{preview}</span>
            </Row>
          }
          name="workRule"
          required={true}
          rules={[{ validator }]}
          className="workRule-form-item"
        >
          <Rule onChange={onChangeRule} className={cx({ validate: validate })} />
        </Form.Item>
        <Form.Item label="编码说明" name="remark">
          <Input.TextArea rows={6} placeholder="请填写编码说明" maxLength={200} showCount />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default AddCodeRule
