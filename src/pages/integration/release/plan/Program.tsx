/*
 * @Author: linqibin
 * @Date: 2023-11-15 10:40:29
 * @LastEditors: linqibin
 * @LastEditTime: 2023-11-17 11:45:24
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Select, Button, Form, Icon } from '@/components'
import { PROGRAM_PERIOD_OPTIONS } from './const'
import { Col, DatePicker, Row, Space, TimePicker } from 'antd'
import CheckCard from '@/pages/operate/scene/create/checkCard'
import { WeekdaysOpt } from '@/pages/operate/scene/create/const'
import { MinusCircleOutlined } from '@ant-design/icons'
import styles from './Program.module.less'

const Program: React.FC<{
  dateChoose: string
  onDateChooseChange?: (v: string) => void
}> = ({ dateChoose, onDateChooseChange }) => {
  return (
    <>
      <Form.Item
        name={['dateChoose']}
        label={'计划执行方案'}
        rules={[{ required: true, message: '请选择执行方案' }]}
        colon={false}
        initialValue="day"
      >
        <Select
          onChange={onDateChooseChange}
          placeholder="请选择执行方案"
          options={PROGRAM_PERIOD_OPTIONS}
        />
      </Form.Item>
      <Form.List name="strategyContent" initialValue={[{}]}>
        {(fields, { remove, add }) => {
          return (
            <>
              {fields.map(({ key, name, ...restField }, index) => (
                <Form.Item
                  key={key}
                  colon={false}
                  labelCol={{ span: 1 }}
                  wrapperCol={{ span: 23 }}
                  label={<span style={{ opacity: 0 }}>方案</span>}
                >
                  <div className={styles['content-box']}>
                    <h3 className={styles.title}>
                      方案{dateChoose === 'custom' ? index + 1 : ''}
                      {fields.length > 1 && (
                        <a onClick={() => remove(name)}>
                          <Icon name="delete" className={styles.delete} />
                          删除
                        </a>
                      )}
                    </h3>
                    <div className={styles.content}>
                      {dateChoose === 'week' && (
                        <Form.Item
                          name={[name, 'chooseData1']}
                          colon={false}
                          label="日期"
                          rules={[{ required: true, message: '请选择日期' }]}
                          labelCol={{ span: 3 }}
                          wrapperCol={{ span: 21 }}
                        >
                          <CheckCard.Group>
                            <Row gutter={0} justify="space-between">
                              {WeekdaysOpt.map((item) => (
                                <Col key={item.value} span={3}>
                                  <CheckCard value={item.value}>{item.label}</CheckCard>
                                </Col>
                              ))}
                            </Row>
                          </CheckCard.Group>
                        </Form.Item>
                      )}
                      {dateChoose === 'custom' && (
                        <Form.Item
                          name={[name, 'chooseData2']}
                          colon={false}
                          label="日期"
                          rules={[{ required: true, message: '请选择日期' }]}
                          labelCol={{ span: 3 }}
                          wrapperCol={{ span: 21 }}
                        >
                          <DatePicker.RangePicker style={{ width: 540 }} />
                        </Form.Item>
                      )}
                      <Form.List name={[name, 'params']} initialValue={[{}]}>
                        {(_fields, { remove: del, add: _add }) => {
                          return (
                            <>
                              {_fields.map((item, idx) => (
                                <Form.Item
                                  key={item.key}
                                  // fieldKey={[item.key, 'param']}
                                  label={`条件${idx + 1}`}
                                  colon={false}
                                  required
                                  labelCol={{ span: 3 }}
                                  wrapperCol={{ span: 21 }}
                                >
                                  <Space>
                                    <Form.Item
                                      noStyle
                                      {...restField}
                                      name={[item.name, 'param']}
                                      rules={[{ required: true, message: '请选择时间' }]}
                                    >
                                      <TimePicker.RangePicker style={{ width: 540 }} />
                                    </Form.Item>
                                    <MinusCircleOutlined
                                      className={styles['delete-icon']}
                                      onClick={() => del(item.name)}
                                    />
                                  </Space>
                                </Form.Item>
                              ))}
                              <Form.Item
                                colon={false}
                                labelCol={{ span: 3 }}
                                wrapperCol={{ span: 20 }}
                                label={<span style={{ opacity: 0 }}>添加</span>}
                              >
                                <Button
                                  type="dashed"
                                  icon="add"
                                  style={{ marginLeft: 0, width: 540 }}
                                  onClick={() => _add()}
                                >
                                  添加
                                </Button>
                              </Form.Item>
                            </>
                          )
                        }}
                      </Form.List>
                    </div>
                  </div>
                </Form.Item>
              ))}
              {dateChoose === 'custom' && (
                <Form.Item
                  colon={false}
                  labelCol={{ span: 1 }}
                  wrapperCol={{ span: 23 }}
                  label={<span style={{ opacity: 0 }}>添加</span>}
                >
                  <Button
                    type="dashed"
                    icon="add"
                    className={styles.add_program}
                    onClick={() => add()}
                    style={{ marginLeft: 0, width: '100%' }}
                  >
                    添加方案
                  </Button>
                </Form.Item>
              )}
            </>
          )
        }}
      </Form.List>
    </>
  )
}
export default Program
