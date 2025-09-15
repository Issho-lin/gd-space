/*
 * @Author: liuyue
 * @Date: 2022-12-16 08:57:04
 * @LastEditors: liuyue
 * @LastEditTime: 2022-12-19 11:57:39
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Col, Row } from 'antd'
import styles from './index.module.less'
import cx from 'classnames'
import TdWithCopy from '../table/copy'
import { useTranslation } from 'react-i18next'
const ParkPanel: React.FC<{
  plate: any
  data: any
  span: number
  plateOnly?: boolean
}> = ({ plate, data, span, plateOnly }) => {
  const { t } = useTranslation('components')
  return (
    <div className={styles.parkPanel}>
      <Row>
        <Col span={span}>
          <div className={cx(styles.item, styles.plate)}>
            <span className={styles.label}>{t('$车牌号：$')}</span>
            <span className={styles.value}>
              {plate
                ? plate?.split('').map((item: any, index: number) => {
                    // eslint-disable-next-line react/no-array-index-key
                    return (
                      <span key={index} className={styles.plateStr}>
                        {item}
                      </span>
                    )
                  })
                : '--'}
            </span>
          </div>
        </Col>
        {plateOnly && <Col span={span} />}
        {data?.map((item: any, idx: number) => {
          return (
            // eslint-disable-next-line react/no-array-index-key
            <Col span={span} key={idx}>
              <div
                className={cx(styles.item, {
                  [styles.redStyle]: item.isRed,
                })}
              >
                <span className={styles.label}>{item.label}：</span>
                <span className={styles.value}>
                  <TdWithCopy padding={0}>{item.value}</TdWithCopy>
                </span>
                {item.subValue && <span className={styles.subValue}>({item.subValue})</span>}
              </div>
            </Col>
          )
        })}
      </Row>
    </div>
  )
}
export default ParkPanel
