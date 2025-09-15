/*
 * @Author: linqibin
 * @Date: 2023-01-11 08:41:25
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-04 09:45:31
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Icon, Modal, Select } from '@/components'
import { MinusCircleOutlined } from '@ant-design/icons'
import { Checkbox, Col, DatePicker, Input, Row, TimePicker } from 'antd'
import { DateOptions, Weekdays, ActionOptions } from './const'
import styles from './add.module.less'
import type { FormInstanceType } from '@/components/form/type'
import { useCallback, useEffect, useState } from 'react'
import dayjs from 'dayjs'
interface IP {
  id?: number
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
  onFinish?: (val: any) => void
  projectOpt: OptionsType[]
  confirmLoading?: boolean
}

const AddForm: React.FC<IP> = ({
  id,
  visible,
  onCancel,
  form,
  onFinish,
  projectOpt,
  confirmLoading,
}) => {
  const [dateType, setDateType] = useState<string[]>([])

  useEffect(() => {
    if (!visible) {
      form.resetFields()
    } else {
      const strategyContent = form.getFieldValue('strategyContent')
      console.log(strategyContent)
      setDateType(strategyContent.map((item: any) => item.dateChoose))
    }
  }, [form, visible])

  const handleFinish = (values: any) => {
    console.log(values)
    const strategyContent = values.strategyContent.map((item: any) => ({
      dateChoose: item.dateChoose,
      chooseData:
        item.dateChoose === 'week'
          ? item.chooseData1
          : item.chooseData2.map((d: any) => dayjs(d).format('YYYY-MM-DD')),
      param: item.params.map((p: any) => ({ ...p, param: dayjs(p.param).format('HH:mm') })),
    }))
    onFinish?.({
      ...values,
      id,
      strategyContent,
    })
  }

  const validator = useCallback(
    (_rules: any, value: any, index) => {
      if (!value) {
        return Promise.reject(new Error('请选择时间'))
      }
      const content = form.getFieldValue('strategyContent')
      const { params } = content[index]
      const filters = params.filter(
        (p: any) => dayjs(p.param).format('HH:mm') === dayjs(value).format('HH:mm'),
      )
      if (filters.length > 1) {
        return Promise.reject(new Error('时间有重复，请重新设置'))
      }
      return Promise.resolve()
    },
    [form],
  )

  return (
    <Modal
      open={visible}
      title={`${id ? '编辑' : '新增'}自控策略`}
      width={760}
      onCancel={onCancel}
      onOk={() => form.submit()}
      confirmLoading={confirmLoading}
      centered
    >
      <Form form={form} style={{ padding: '0 20px' }} onFinish={handleFinish}>
        <Row>
          <Col span={12}>
            <Form.Item
              label="项目名称"
              name="projectId"
              rules={[{ required: true }]}
              labelCol={{ span: 6 }}
              wrapperCol={{ span: 16 }}
            >
              <Select
                options={projectOpt}
                placeholder="请选择项目"
                style={{ width: 180 }}
                showSearch
                optionFilterProp="label"
                disabled={!!id}
              />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item
              label="策略名称"
              name="strategyName"
              rules={[{ required: true }]}
              labelCol={{ span: 6 }}
              wrapperCol={{ span: 16 }}
            >
              <Input placeholder="请输入策略名称" maxLength={50} showCount />
            </Form.Item>
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <Form.Item label="策略内容" required labelCol={{ span: 3 }} wrapperCol={{ span: 20 }}>
              <Form.List name="strategyContent" initialValue={[{}]}>
                {(fields, { add, remove }) => {
                  return (
                    <>
                      {fields.map(({ key, name, ...restField }, index) => (
                        <div key={key} className={styles['content-box']}>
                          <h3 className={styles.title}>
                            配置{index + 1}
                            {fields.length > 1 && (
                              <a
                                onClick={() => {
                                  remove(name)
                                  setDateType((pre) => {
                                    pre.splice(index, 1)
                                    return [...pre]
                                  })
                                }}
                              >
                                <Icon name="delete" className={styles.delete} />
                                删除
                              </a>
                            )}
                          </h3>
                          <div className={styles.content}>
                            <Form.Item
                              {...restField}
                              name={[name, 'dateChoose']}
                              // fieldKey={[fieldKey, 'dateChoose']}
                              label="日期选择"
                              labelCol={{ span: 4 }}
                              initialValue="week"
                            >
                              <Select
                                options={DateOptions}
                                placeholder="请选择日期"
                                style={{ width: 220 }}
                                onChange={(v) =>
                                  setDateType((pre) => {
                                    pre[index] = v
                                    return [...pre]
                                  })
                                }
                              />
                            </Form.Item>
                            {dateType[index] !== 'custom' ? (
                              <Form.Item
                                {...restField}
                                name={[name, 'chooseData1']}
                                // fieldKey={[fieldKey, 'chooseData1']}
                                colon={false}
                                labelCol={{ span: 4 }}
                                label={<span style={{ opacity: 0 }}>日期选择</span>}
                                rules={[{ required: true, message: '请选择具体日期' }]}
                                style={{ paddingBottom: 10 }}
                              >
                                <Checkbox.Group>
                                  {Weekdays.map((item) => (
                                    <Checkbox key={item.value} value={item.value}>
                                      {item.label}
                                    </Checkbox>
                                  ))}
                                </Checkbox.Group>
                              </Form.Item>
                            ) : (
                              <Form.Item
                                {...restField}
                                name={[name, 'chooseData2']}
                                // fieldKey={[fieldKey, 'chooseData2']}
                                colon={false}
                                labelCol={{ span: 4 }}
                                label={<span style={{ opacity: 0 }}>日期选择</span>}
                                rules={[{ required: true, message: '请选择具体日期' }]}
                                style={{ paddingBottom: 10 }}
                              >
                                <DatePicker.RangePicker style={{ width: 220 }} />
                              </Form.Item>
                            )}
                            <Form.List name={[name, 'params']} initialValue={[{}]}>
                              {(_fields, { remove: del, add: _add }) => {
                                return (
                                  <>
                                    {_fields.map((item, idx) => (
                                      <Row key={item.key}>
                                        <Col span={12}>
                                          <Form.Item
                                            {...restField}
                                            name={[item.name, 'param']}
                                            // fieldKey={[item.fieldKey, 'param']}
                                            label={`条件${idx + 1}`}
                                            labelCol={{ span: 8 }}
                                            wrapperCol={{ span: 16 }}
                                            required
                                            rules={[
                                              {
                                                validator: (rules, value) =>
                                                  validator(rules, value, index),
                                              },
                                            ]}
                                          >
                                            <TimePicker format="HH:mm" style={{ width: 154 }} />
                                          </Form.Item>
                                        </Col>
                                        <Col span={11}>
                                          <Form.Item
                                            {...restField}
                                            name={[item.name, 'action']}
                                            // fieldKey={[item.fieldKey, 'action']}
                                            label={`执行动作${idx + 1}`}
                                            labelCol={{ span: 10 }}
                                            wrapperCol={{ span: 14 }}
                                            rules={[{ required: true, message: '请选择执行动作' }]}
                                          >
                                            <Select
                                              placeholder="请选择执行动作"
                                              style={{ width: 140 }}
                                              options={ActionOptions}
                                            />
                                          </Form.Item>
                                        </Col>
                                        {_fields.length > 1 && (
                                          <Col span={1}>
                                            <MinusCircleOutlined
                                              className={styles['delete-icon']}
                                              onClick={() => del(item.name)}
                                            />
                                          </Col>
                                        )}
                                      </Row>
                                    ))}
                                    <Row>
                                      <Col span={24}>
                                        <Form.Item
                                          colon={false}
                                          labelCol={{ span: 4 }}
                                          label={<span style={{ opacity: 0 }}>添加</span>}
                                        >
                                          <Button
                                            type="dashed"
                                            icon="add"
                                            style={{ marginLeft: 0, width: '100%' }}
                                            onClick={() => _add()}
                                          >
                                            添加
                                          </Button>
                                        </Form.Item>
                                      </Col>
                                    </Row>
                                  </>
                                )
                              }}
                            </Form.List>
                          </div>
                        </div>
                      ))}
                      <Button type="primary" icon="add" onClick={() => add()}>
                        添加策略
                      </Button>
                    </>
                  )
                }}
              </Form.List>
            </Form.Item>
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <Form.Item label="备注" name="remark" labelCol={{ span: 3 }} wrapperCol={{ span: 20 }}>
              <Input.TextArea rows={4} placeholder="请输入备注" maxLength={200} showCount />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  )
}
export default AddForm
