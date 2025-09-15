/*
 * @Author: linqibin
 * @Date: 2023-01-16 14:16:44
 * @LastEditors: linqibin
 * @LastEditTime: 2025-05-14 18:04:09
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, Modal } from '@/components'
import type { FormInstanceType } from '@/components/form/type'
import { Col, Row } from 'antd'
import cx from 'classnames'
import Text from '@/pages/integration/common/text'
import { ActionOptions, Weekdays } from './const'
import styles from './detail.module.less'
import type { StrategyContentType } from '@/api/integration/lighting'

const WeekdaysArr = Weekdays.map((item) => item.label)

const ContentList: React.FC<{
  value?: StrategyContentType[]
}> = ({ value = [] }) => {
  return (
    <ul>
      {value.map((item, index) => {
        return (
          // eslint-disable-next-line react/no-array-index-key
          <li key={index} className={styles['content-box']}>
            <h3 className={styles.h3}>
              <span className={styles.name}>配置{index + 1}</span>
              <span className={styles.date}>
                {item.dateChoose === 'week'
                  ? item.chooseData
                      ?.sort((a, b) => +a - +b)
                      .map((d) => WeekdaysArr[+d - 1])
                      ?.join('、')
                  : item.chooseData?.join('~')}
              </span>
            </h3>
            {item.param?.map((v, i) => (
              // eslint-disable-next-line react/no-array-index-key
              <div key={i} className={styles.item}>
                <div className={styles.head}>
                  <span>条件{i + 1}</span>
                  <span>状态</span>
                </div>
                <div className={styles.body}>
                  <span>{v.param}</span>
                  <span className={styles.status}>
                    <i className={cx({ [styles.open]: +v.action === 1 })}>
                      {ActionOptions.find((opt) => opt.value === +v.action)?.label}
                    </i>
                  </span>
                </div>
              </div>
            ))}
          </li>
        )
      })}
    </ul>
  )
}

interface IP {
  visible: boolean
  onCancel?: () => void
  form: FormInstanceType
}

const DetailForm: React.FC<IP> = ({ visible, onCancel, form }) => {
  return (
    <Modal
      open={visible}
      title="详情"
      onCancel={onCancel}
      width={760}
      footer={<Button onClick={onCancel}>关闭</Button>}
      centered
    >
      <Form form={form}>
        <Row>
          <Col span={12}>
            <Form.Item
              name="strategyName"
              label="策略名称"
              labelCol={{ span: 6 }}
              wrapperCol={{ span: 16 }}
            >
              <Text />
            </Form.Item>
          </Col>
          <Col span={12}>
            <Form.Item name="remark" label="备注" labelCol={{ span: 6 }} wrapperCol={{ span: 16 }}>
              <Text />
            </Form.Item>
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <Form.Item label="策略内容" labelCol={{ span: 3 }} wrapperCol={{ span: 20 }}>
              <div />
            </Form.Item>
          </Col>
        </Row>
        <Row>
          <Col span={24}>
            <Form.Item
              name="strategyContent"
              style={{ paddingLeft: 20 }}
              labelCol={{ span: 0 }}
              wrapperCol={{ span: 23 }}
            >
              <ContentList />
            </Form.Item>
          </Col>
        </Row>
      </Form>
    </Modal>
  )
}
export default DetailForm
