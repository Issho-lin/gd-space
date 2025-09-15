/*
 * @Author: linqibin
 * @Date: 2025-03-28 16:29:29
 * @LastEditors: linqibin
 * @LastEditTime: 2025-03-28 17:38:41
 * @Description:
 *
 * Copyright (c) 2025 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import Search from '@/pages/energy/analyze/trend/search'
import { TIME_DIMENSION_OPTIONS } from './const'
import StatisCard from './statis'
import styles from './index.module.less'
import { Col, Row } from 'antd'
import { SubTitle } from '@components'
import Plan from './plan'
import Rate from './rate'
import Bar from './bar'

const statisData = [
  {
    label: '报警总数',
    value: 1000,
  },
  {
    label: '未消警数',
    value: 100,
  },
  {
    label: '已消警数',
    value: 900,
  },
  {
    label: '最近24小时告警次数',
    value: 1,
  },
]

const planData = [
  {
    name: '严重',
    value: 35,
    itemStyle: { color: '#f9906b' },
  },
  {
    name: '一般',
    value: 25,
    itemStyle: { color: '#bfe1ff' },
  },
  {
    name: '消息',
    value: 40,
    itemStyle: { color: '#6cd4e5' },
  },
]

const rateData = [
  { value: 48, label: '严重', color: '#EE683B' },
  { value: 48, label: '一般', color: '#71A8FD' },
  { value: 48, label: '消息', color: '#3CBFD5' },
]

const AlarmOverview: React.FC = () => {
  return (
    <Main style={{ paddingTop: 0 }}>
      <Search timeDimensionOptions={TIME_DIMENSION_OPTIONS} style={{ padding: '20px 0 26px' }} />
      <StatisCard data={statisData} />
      <div className={styles.charts}>
        {/* <Row style={{ height: '100%' }}> */}
        <Row className={styles.charts_top}>
          <Col span={10}>
            <SubTitle>未消警数量</SubTitle>
            <Plan data={planData} total={100} />
          </Col>
          <Col span={14}>
            <SubTitle>未消警比例</SubTitle>
            <Row style={{ height: 'calc(100% - 22px)' }}>
              {rateData?.map((item) => (
                <Col span={8} key={item.label}>
                  <Rate data={item.value} title={item.label} color={item.color} />
                </Col>
              ))}
            </Row>
          </Col>
        </Row>
        <Row className={styles.charts_bottom}>
          {/* <SubTitle style={{ paddingTop: 26 }}>报警数量</SubTitle> */}
          <Col span={24}>
            <SubTitle style={{ paddingTop: 16 }}>报警数量</SubTitle>
            <Bar />
          </Col>
        </Row>
        {/* </Row> */}
      </div>
    </Main>
  )
}
export default AlarmOverview
