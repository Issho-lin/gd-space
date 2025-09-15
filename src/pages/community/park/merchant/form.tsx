/*
 * @Author: linqibin
 * @Date: 2022-03-09 17:50:29
 * @LastEditors: linqibin
 * @LastEditTime: 2022-03-11 09:15:45
 * @Description: 商户管理-新增编辑表单
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Modal, Form, Select } from '@/components'
import { DatePicker, Input, TimePicker } from 'antd'
import { MinusCircleOutlined } from '@ant-design/icons'
import type { FormInstanceType } from '@/components/form/type'

type PropsType = {
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
}

const OperateForm: React.FC<PropsType> = ({ visible, onCancel, form }) => {
  return (
    <Modal
      visible={visible}
      title="新增商户信息"
      width={650}
      onOk={() => {
        form.submit()
      }}
      onCancel={onCancel}
    >
      <Form form={form} layout={{ labelCol: { span: 6 }, wrapperCol: { span: 15 } }}>
        <Form.Item label="项目名称" name="projectId" rules={[{ required: true }]}>
          <Select>
            <Select.Option value={1}>123</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item label="车场名称" name="parkId" rules={[{ required: true }]}>
          <Select>
            <Select.Option value={1}>123</Select.Option>
          </Select>
        </Form.Item>
        <Form.Item label="商户名称" name="merchantName" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="联系电话" name="mobile" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
        <Form.Item label="优惠折扣" name="discount" rules={[{ required: true }]}>
          <Input addonAfter="%" />
        </Form.Item>
        <Form.Item label="优惠时限" name="limit" rules={[{ required: true }]}>
          <Input addonAfter="小时" />
        </Form.Item>
        <Form.List name="period" initialValue={[{}]}>
          {(fields, { add, remove }) => (
            <>
              {fields.map(({ key, name, ...restField }, index) => {
                return (
                  <Form.Item
                    key={key}
                    label={<span style={{ opacity: index > 0 ? 0 : 1 }}>优惠时段</span>}
                    colon={index === 0}
                  >
                    <Form.Item
                      noStyle
                      {...restField}
                      name={[name, 'period']}
                      // fieldKey={[fieldKey, 'period']}
                      rules={[{ required: true, message: '请选择优惠时段' }]}
                    >
                      <TimePicker.RangePicker
                        style={
                          fields.length > 1 ? { width: '90%', marginRight: 10 } : { width: '100%' }
                        }
                      />
                    </Form.Item>
                    {fields.length > 1 ? (
                      <MinusCircleOutlined
                        className="dynamic-delete-button"
                        onClick={() => remove(name)}
                      />
                    ) : null}
                  </Form.Item>
                )
              })}
              <Form.Item colon={false} label={<span style={{ opacity: 0 }}>添加时段</span>}>
                <a onClick={() => add()}>+添加优惠时段</a>
              </Form.Item>
            </>
          )}
        </Form.List>
        <Form.Item label="合约时间" name="time" rules={[{ required: true }]}>
          <DatePicker.RangePicker style={{ width: '100%' }} />
        </Form.Item>
        <Form.Item label="库存数量" name="count" rules={[{ required: true }]}>
          <Input />
        </Form.Item>
      </Form>
    </Modal>
  )
}
export default OperateForm
