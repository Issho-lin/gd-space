import { Col, Row, Space } from 'antd'
import styles from './cards.module.less'
import { useMemo } from 'react'
import { Contrast } from './const'
import type { ResStatistics } from '@/api/energy/overview'
import { Icon, Loading } from '@components'

interface IProps {
  data?: ResStatistics
  loading?: boolean
  subItem?: any
}

const Cards: React.FC<IProps> = ({ data, loading, subItem }) => {
  const cardData = useMemo(() => {
    return [
      {
        label: '分项名称',
        value: subItem?.label ?? '--',
        icon: <Icon name="subItem" color="#aac3db" size={28} />,
        extra: (
          <Row justify="space-between" style={{ width: '100%' }}>
            <span className={styles.label}>分项子级</span>{' '}
            <span className={styles.value}>{subItem?.children?.length ?? '--'}</span>
          </Row>
        ),
      },
      {
        label: '总能耗',
        value: data?.totalEnergy ?? '--',
        unit: subItem?.unit ?? '',
        icon: <Icon name="totalEnergy" color="#aac3db" size={28} />,
        extra: (
          <Row justify="space-between" style={{ width: '100%' }}>
            <Space>
              <span className={styles.label}>能耗定额</span>
              <i className={styles.value}>{data?.quotaEnergy ?? '--'}</i>
            </Space>
            <Space>
              <span className={styles.label}>用能进度</span>
              <i className={styles.value}>{data?.energyProgress ?? '--'}</i>
            </Space>
          </Row>
        ),
      },
      {
        label: '损耗量',
        value: data?.loss ?? '--',
        unit: subItem?.unit ?? '',
        icon: <Icon name="loss" color="#aac3db" size={28} />,
        extra: <Contrast yoy={data?.lossYoy} mom={data?.lossMom} />,
      },
      {
        label: '单平米能耗',
        value: data?.squareMeter ?? '--',
        unit: (subItem?.unit ?? '--') + '/㎡',
        icon: <Icon name="squareMeter" color="#aac3db" size={28} />,
        extra: <Contrast yoy={data?.squareMeterYoy} mom={data?.squareMeterMom} />,
      },
      {
        label: '标煤',
        value: data?.coal ?? '--',
        unit: 'tce',
        icon: <Icon name="coal" color="#aac3db" size={28} />,
        extra: <Contrast yoy={data?.coalYoy} mom={data?.coalMom} />,
      },
      {
        label: '碳排放',
        value: data?.carbon ?? '--',
        unit: 'tCO2e',
        icon: <Icon name="carbon" color="#aac3db" size={28} />,
        extra: <Contrast yoy={data?.carbonYoy} mom={data?.carbonMom} />,
      },
    ]
  }, [data, subItem])
  return (
    <Row gutter={20} style={{ position: 'relative' }}>
      {cardData.map((item, index) => (
        // eslint-disable-next-line react/no-array-index-key
        <Col span={8} key={index}>
          <div className={styles.card}>
            <div className={styles.card_body}>
              <div className={styles.icon_box}>{item.icon}</div>
              <div className={styles.info}>
                <span className={styles.label}>{item.label}</span>
                <span className={styles.value}>
                  {item.value} <i className={styles.unit}>{item.unit}</i>
                </span>
              </div>
            </div>
            <div className={styles.card_extra}>{item.extra}</div>
          </div>
        </Col>
      ))}
      <Loading show={loading} />
    </Row>
  )
}
export default Cards
