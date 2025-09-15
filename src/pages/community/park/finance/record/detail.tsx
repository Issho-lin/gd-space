/*
 * @Author: linqibin
 * @Date: 2022-02-24 18:39:44
 * @LastEditors: liuyue
 * @LastEditTime: 2022-12-19 09:54:29
 * @Description: 财务管控详情
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Drawer, Form, Table } from '@/components'
import { detailFormData, DetailColumns } from './const'
import styles from './detail.module.less'
import type { FormInstanceType } from '@/components/form/type'
import { Col, Row } from 'antd'

type PropsType = {
  visible: boolean
  onClose: () => void
  form: FormInstanceType
  projectId?: number
  dayTime?: string
  dataSource: {
    cardAmount: string
    temporaryAmount: string
    errorAmount: string
  }[]
}

const Detail: React.FC<PropsType> = ({ visible, onClose, form, dataSource }) => {
  return (
    <Drawer
      open={visible}
      onClose={onClose}
      width={1090}
      title="财务详情"
      subtitle={form.getFieldValue('projectName')}
      forceRender
    >
      <Form
        form={form}
        className={styles.form}
        layout={{ labelCol: { span: 0 }, wrapperCol: { span: 24 } }}
      >
        <Row gutter={10}>
          <div style={{ display: 'flex', flexWrap: 'wrap' }}>
            {detailFormData.map((item, index) => (
              // eslint-disable-next-line react/no-array-index-key
              <Col key={index} span={item.name === 'dayTime' ? 16 : 8}>
                <div style={{ width: item.width }} key={item.key}>
                  <Form.Item>
                    <span className={styles.item}>
                      <label>{item.label}：</label>
                      <i>
                        {item.prefix}
                        {form.getFieldValue(item.name)}
                      </i>
                    </span>
                  </Form.Item>
                </div>
              </Col>
            ))}
          </div>
        </Row>
      </Form>
      <Table columns={DetailColumns} dataSource={dataSource} pagination={false} />
      {/* <Tabs className="custom-tabs">
        <Tabs.TabPane tab="月卡收入" key={1}>
          <CardIncomeFlow projectId={projectId} dayTime={dayTime} />
        </Tabs.TabPane>
        <Tabs.TabPane tab="临停收入" key={2}>
          <TempIncomeFlow projectId={projectId} dayTime={dayTime} />
        </Tabs.TabPane>
        <Tabs.TabPane tab="异常收入" key={3}>
          <AbnormalIncomeFlow projectId={projectId} dayTime={dayTime} />
        </Tabs.TabPane>
      </Tabs> */}
    </Drawer>
  )
}
export default Detail
