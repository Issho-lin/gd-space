/*
 * @Author: liuyue
 * @Date: 2023-01-09 16:44:27
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 10:17:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Drawer, Icon, PreviewImg, SubTitle } from '@/components'
import { Col, Row } from 'antd'
import { _detailData } from './const'
import styles from './detail.module.less'

export const Detail: React.FC<{
  visible?: boolean
  onClose?: () => void
  detailData: any
}> = ({ visible, onClose, detailData }) => {
  return (
    <>
      <Drawer open={visible} width={830} onClose={onClose} forceRender title={'返回'}>
        <SubTitle style={{ marginTop: 60, marginBottom: 20 }}>告警详情</SubTitle>
        <Row>
          {_detailData.map((item, idx) => {
            if (item.label === '现场画面') {
              return (
                // eslint-disable-next-line react/no-array-index-key
                <Col span={24} key={idx}>
                  <div className={styles.item}>
                    <div className={styles.label}>{item.label}:</div>
                    <div className={styles.value}>
                      {detailData[item.value] instanceof Array &&
                        detailData[item.value]?.map((msg: any, i: any) => {
                          return (
                            // eslint-disable-next-line react/no-array-index-key
                            <div className={styles.msg} key={i}>
                              {!!msg ? (
                                <PreviewImg src={msg} width={118} height={86} />
                              ) : (
                                <Icon name="pic" color="#D3E9FB" size={20} />
                              )}
                            </div>
                          )
                        })}
                    </div>
                  </div>
                </Col>
              )
            } else {
              return (
                // eslint-disable-next-line react/no-array-index-key
                <Col span={12} key={idx}>
                  <div className={styles.item}>
                    <div className={styles.label}>{item.label}:</div>
                    <div className={styles.value}>{detailData[item.value] || '--'}</div>
                  </div>
                </Col>
              )
            }
          })}
        </Row>
      </Drawer>
    </>
  )
}
