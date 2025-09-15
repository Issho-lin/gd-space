import { Col, Row, Space, Typography } from 'antd'
import Legend from '../quota/monitor/legend'
import styles from './datePopover.module.less'
import cx from 'classnames'
import type { EnergyOverview } from '@/api/energy'
import { useNavigate } from 'react-router-dom'

interface IProps {
  data?: EnergyOverview.ResMonitorDay
}

const legend = [
  { color: '#c4e3c4', text: '实际比用能预测低', type: 'rect' },
  { color: '#f3cacb', text: '实际比用能预测高', type: 'rect' },
]

const DatePopover: React.FC<IProps> = ({ data }) => {
  const navigate = useNavigate()

  const onDetail = () => {
    if (!data) return
    navigate(
      '/lighting/energyManage/quota-monitor/' +
        data.quotaPlanId +
        '?time=' +
        data.dayTime +
        '&unit=' +
        data.basicUnit,
    )
  }

  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <Row>
          <Col span={12}>
            <span className={styles.label}>所属计划：</span>
            <span className={styles.value}>{data?.planName}</span>
          </Col>
          <Col span={12}>
            <span className={styles.label}>计划时间：</span>
            <span className={styles.value}>{data?.planTime}</span>
          </Col>
          <Col span={12}>
            <span className={styles.label}>能耗定额：</span>
            <span className={styles.value}>
              {data?.planEnergy} {data?.basicUnit}
            </span>
          </Col>
          <Col span={12}>
            <span className={styles.label}>能耗差额：</span>
            <span className={styles.value}>
              <Typography.Text
                type={
                  Number(data?.deviationEnergy) > 0
                    ? 'danger'
                    : Number(data?.deviationEnergy) < 0
                    ? 'success'
                    : undefined
                }
              >
                {data?.deviationEnergy} {data?.basicUnit}
              </Typography.Text>
            </span>
          </Col>
          <Col span={12}>
            <span className={styles.label}>当日能耗：</span>
            <span className={styles.value}>
              {data?.actualEnergy} {data?.basicUnit}
            </span>
          </Col>
          <Col span={12}>
            <span className={styles.label}>能耗进度：</span>
            <span className={styles.value}>
              <Typography.Text type="warning">{data?.progress}</Typography.Text>
            </span>
          </Col>
        </Row>
      </div>
      <div className={styles.footer}>
        <Row justify="space-between">
          <div className={styles.title}>
            <Space>
              <span> 分时能耗预测情况如下</span>
              <a onClick={onDetail}>查看详情</a>
            </Space>
          </div>
          <div>
            <Legend data={legend} fontSize={12} />
          </div>
        </Row>
        <Row>
          <div className={styles.rule}>
            {data?.hours?.map((item, index) => (
              <div
                key={item.hourTime}
                className={cx(styles['rule-line'], {
                  [styles['line-lower']]: item.deviationHeight < 0,
                  [styles['line-higher']]: item.deviationHeight > 0,
                })}
              >
                <div className={styles.line} />
                <span className={styles.txt}>{index}</span>
              </div>
            ))}
          </div>
        </Row>
      </div>
    </div>
  )
}
export default DatePopover
