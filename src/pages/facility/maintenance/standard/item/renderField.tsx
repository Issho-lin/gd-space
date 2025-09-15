import { Form, Select, NumRange } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Input, Row, Col } from 'antd'
import { useState } from 'react'
import { ISREQUIRED_OPTIONS } from '../const'
interface IProps {
  fieldType: number
  form: FormInstanceType
  num: number
}
const RenderField: React.FC<IProps> = ({ fieldType, form, num }) => {
  const [selectOpt, setSelectOpt] = useState<{ label: string; value: string }[]>([])
  if (fieldType === 1) {
    return (
      <>
        <Row justify="space-between">
          <Col span={11}>
            <Form.Item
              label="判断选项"
              name="judgeOption"
              required
              rules={[
                {
                  validator: (_rules: any, value: string) => {
                    if (!value.length) {
                      setSelectOpt([])
                      return Promise.reject(new Error('请输入判断选项'))
                    }
                    if (value.length > 10) {
                      setSelectOpt([])
                      return Promise.reject(new Error('不超过10个字符'))
                    }
                    if (/^((.*)\/{2,}(.*)|(.*)\/+|\/+(.*))$/.test(value)) {
                      setSelectOpt([])
                      return Promise.reject(new Error('非法取值'))
                    } else {
                      const res = value.split('/')
                      for (let index = 0; index < res.length; index++) {
                        const element = res[index]
                        if (!/^([a-zA-Z\u4e00-\u9fa5]+|[+-]?(\d+\.\d+|\d+|\.\d+))$/.test(element)) {
                          setSelectOpt([])
                          return Promise.reject(new Error('仅支持中英文及正负数和小数点'))
                        }
                      }
                      setSelectOpt(
                        Array.from(new Set(res)).map((item) => ({ label: item, value: item })),
                      )
                      return Promise.resolve()
                    }
                  },
                },
              ]}
              tooltip="输入为选项1/选项2/选项3，那正常值下拉有3个选项，分别为选项1、选项2、选项3。"
            >
              <Input
                disabled={num === 3}
                autoComplete="off"
                placeholder="输入示例：正常/异常"
                onBlur={() => {
                  form.setFieldsValue({ judgeNormal: undefined })
                }}
              />
            </Form.Item>
          </Col>
          <Col span={11}>
            <Form.Item
              label="正常值"
              name="judgeNormal"
              rules={[{ required: true, message: '请选择正常值' }]}
            >
              <Select disabled={num === 3} placeholder="请选择正常值" options={selectOpt} />
            </Form.Item>
          </Col>
        </Row>
      </>
    )
  }
  if (fieldType === 2) {
    return (
      <Row justify="space-between">
        <Col span={11}>
          <Form.Item
            label="数值范围"
            name="rangeVal"
            rules={[
              { required: true, message: '请输入数值范围' },
              {
                validator: (_rules: any, value: string) => {
                  const [min, max] = value.split(',')
                  if (max.length > 10 || min.length > 10)
                    return Promise.reject(new Error('不超过10个字符'))
                  return Promise.resolve()
                },
              },
            ]}
          >
            <NumRange disabled={num === 3} />
          </Form.Item>
        </Col>
      </Row>
    )
  }
  if (fieldType === 3 || fieldType === 4) {
    return (
      <Row justify="space-between">
        {/* <Col span={11}>
          <Form.Item
            label="检查项"
            name="check"
            rules={[{ required: true, message: '请输入检查项' }]}
          >
            <Input disabled={num === 3} autoComplete="off" placeholder="请输入检查项" />
          </Form.Item>
        </Col> */}
        <Col span={11}>
          <Form.Item
            label="是否必填"
            name="require"
            rules={[{ required: true, message: '是否必填' }]}
          >
            <Select disabled={num === 3} placeholder="请选择正常值" options={ISREQUIRED_OPTIONS} />
          </Form.Item>
        </Col>
      </Row>
    )
  }
  return null
}
export default RenderField
