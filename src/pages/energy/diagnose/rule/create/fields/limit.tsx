import { Icon, Select } from '@components'
import styles from './index.module.less'
import {
  Col,
  Row,
  type FormListFieldData,
  Form,
  TimePicker,
  DatePicker,
  type FormInstance,
} from 'antd'
import {
  DATE_CYCLE,
  DATE_CYCLE_OPTIONS,
  LIMIT_TYPE,
  LIMIT_TYPE_OPTIONS,
  WEEK_DAY_OPTIONS,
} from './const'
import CheckCard from '@/components/check/CheckCard'
import type { DataNode } from 'antd/es/tree'
import Device from './device'
import Condition from './condition'

interface IProps {
  title: string
  projectId: number
  field: FormListFieldData
  form: FormInstance
  onRemove: () => void
  productTree?: DataNode[]
}

const LimitField: React.FC<IProps> = ({
  title,
  projectId,
  form,
  field: { key, name, ...restField },
  onRemove,
  productTree,
}) => {
  const conditionType = Form.useWatch(['limit', name, 'conditionType'])
  const timeType = Form.useWatch(['limit', name, 'timeType'])

  return (
    <div className={styles.fields} key={key}>
      <div className={styles['fields-header']}>
        {title}{' '}
        <a onClick={onRemove}>
          <Icon name="delete" /> 删除
        </a>
      </div>
      <Row className={styles['fields-content']}>
        <Col span={8}>
          <Form.Item
            {...restField}
            name={[name, 'conditionType']}
            rules={[{ required: true }]}
            label="限制条件类型"
            initialValue={LIMIT_TYPE.DEVICE}
          >
            <Select options={LIMIT_TYPE_OPTIONS} />
          </Form.Item>
        </Col>
        {conditionType === LIMIT_TYPE.DEVICE && (
          <>
            <Device
              field={{ key, name, ...restField }}
              productTree={productTree}
              formListName="limit"
              projectId={projectId}
              form={form}
            />
            <Condition field={{ key, name, ...restField }} formListName="limit" form={form} />
          </>
        )}
        {conditionType === LIMIT_TYPE.TIME_RANGE && (
          <>
            <Col span={8}>
              <Form.Item
                {...restField}
                name={[name, 'limitTime']}
                rules={[{ required: true }]}
                label="限制起止时间"
              >
                <TimePicker.RangePicker
                  style={{ width: '100%' }}
                  showSecond={false}
                  format="HH:mm"
                />
              </Form.Item>
            </Col>
            <Col span={8}>
              <Form.Item
                {...restField}
                name={[name, 'timeType']}
                rules={[{ required: true }]}
                label="重复周期"
              >
                <Select options={DATE_CYCLE_OPTIONS} />
              </Form.Item>
            </Col>
            {timeType === DATE_CYCLE.EVERY_WEEK && (
              <Col span={24}>
                <Form.Item
                  {...restField}
                  name={[name, 'timeWeek']}
                  rules={[{ required: true }]}
                  label="设置重复周期"
                  labelCol={{ span: 27 }}
                  wrapperCol={{ span: 10 }}
                >
                  <CheckCard.Group>
                    <Row gutter={0}>
                      {WEEK_DAY_OPTIONS.map((item) => (
                        <Col key={item.value} span={3}>
                          <CheckCard value={item.value}>{item.label}</CheckCard>
                        </Col>
                      ))}
                    </Row>
                  </CheckCard.Group>
                </Form.Item>
              </Col>
            )}
            {timeType === DATE_CYCLE.ASSIGN_DATE && (
              <Col span={8}>
                <Form.Item
                  {...restField}
                  name={[name, 'dayTime']}
                  rules={[{ required: true }]}
                  label="设置重复周期"
                >
                  <DatePicker.RangePicker
                    placeholder={['开始日期', '截止日期']}
                    style={{ width: '100%' }}
                  />
                </Form.Item>
              </Col>
            )}
          </>
        )}
      </Row>
    </div>
  )
}
export default LimitField
