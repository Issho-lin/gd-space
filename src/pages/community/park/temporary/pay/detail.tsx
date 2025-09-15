/*
 * @Author: liuyue
 * @Date: 2022-07-29 14:48:50
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-28 18:48:37
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { Drawer, Icon, ParkPanel, PreviewImg } from '@/components'
import { Carousel, Col, Row } from 'antd'
import { detailMap } from './cosnt'
import styles from './detail.module.less'

export const Detail: React.FC<{
  visible?: boolean
  onClose?: () => void
  recordInfo: any
  title: string
}> = ({ visible, onClose, recordInfo, title }) => {
  return (
    <>
      <Drawer open={visible} title={title} width={830} onClose={onClose} forceRender>
        <div className={styles['record-detail']}>
          <div className={styles.content}>
            <div className={styles.info}>
              <ParkPanel
                plate={recordInfo?.plate}
                data={detailMap(recordInfo)}
                span={12}
                plateOnly={true}
              />
            </div>

            <div className={styles.info}>
              <Row gutter={[16, 16]}>
                <Col className="gutter-row" span={12}>
                  <div>
                    <span className={styles.label}>进场通道：</span>
                    <span className={styles.value}>{recordInfo.inLaneName || '--'}</span>
                  </div>
                </Col>
                <Col className="gutter-row" span={12}>
                  <div>
                    <span className={styles.label}>进场时间：</span>
                    <span className={styles.value}>{recordInfo.inTime || '--'}</span>
                  </div>
                </Col>
                <Col className="gutter-row" span={12}>
                  <div>
                    <span className={styles.label}>出场通道：</span>
                    <span className={styles.value}>{recordInfo.outLaneName || '--'}</span>
                  </div>
                </Col>
                <Col className="gutter-row" span={12}>
                  <div>
                    <span className={styles.label}>出场时间：</span>
                    <span className={styles.value}>{recordInfo.outTime || '--'}</span>
                  </div>
                </Col>
                <Col className="gutter-row" span={24}>
                  <div style={{ display: 'flex' }}>
                    <span
                      className={styles.label}
                      style={{ verticalAlign: 'top', flex: '0 0 auto' }}
                    >
                      进出场图片：
                    </span>
                    <span className={styles.value}>
                      <div
                        className={styles.imgItem}
                        style={{
                          display:
                            recordInfo.inPicture || recordInfo.inPicture2 ? 'inline-block' : 'none',
                        }}
                      >
                        <Carousel autoplay={true}>
                          {recordInfo.inPicture && (
                            <PreviewImg
                              src={recordInfo.inPicture}
                              objectFit="fill"
                              width={226}
                              height={160}
                            />
                          )}

                          {recordInfo.inPicture2 && (
                            <PreviewImg
                              src={recordInfo.inPicture2}
                              objectFit="fill"
                              width={226}
                              height={160}
                            />
                          )}
                        </Carousel>
                        入场照
                      </div>
                      <div
                        className={styles.imgItem}
                        style={{
                          display:
                            !recordInfo.inPicture && !recordInfo.inPicture2
                              ? 'inline-block'
                              : 'none',
                        }}
                      >
                        <div className={styles.nodata}>
                          <Icon name="pic" color="#D3E9FB" size={30} />
                        </div>
                        未采集到入场照
                      </div>
                      <div
                        className={styles.imgItem}
                        style={{
                          display:
                            recordInfo.outPicture || recordInfo.outPicture2
                              ? 'inline-block'
                              : 'none',
                        }}
                      >
                        <Carousel autoplay={true}>
                          {recordInfo.outPicture && (
                            <PreviewImg
                              src={recordInfo.outPicture}
                              objectFit="fill"
                              width={226}
                              height={160}
                            />
                          )}

                          {recordInfo.outPicture2 && (
                            <PreviewImg
                              src={recordInfo.outPicture2}
                              objectFit="fill"
                              width={226}
                              height={160}
                            />
                          )}
                        </Carousel>
                        出场照
                      </div>
                      <div
                        className={styles.imgItem}
                        style={{
                          display:
                            !recordInfo.outPicture && !recordInfo.outPicture2
                              ? 'inline-block'
                              : 'none',
                        }}
                      >
                        <div className={styles.nodata}>
                          <Icon name="pic" color="#D3E9FB" size={30} />
                        </div>
                        未采集到出场照
                      </div>
                    </span>
                  </div>
                </Col>
              </Row>
            </div>
            <div className={styles.line} />
            <div className={styles.info}>
              <Row gutter={[16, 16]}>
                <Col className="gutter-row" span={24}>
                  <div>
                    <span className={styles.label}>应收金额：</span>
                    <span className={styles.value}>{recordInfo.tranAmount || 0}元</span>
                  </div>
                </Col>
                <Col className="gutter-row" span={24}>
                  <div>
                    <span className={styles.label}>优惠金额：</span>
                    <span className={styles.value}>{recordInfo.deductedAmount || 0}元</span>
                  </div>
                </Col>
                <Col className="gutter-row" span={24}>
                  <div>
                    <span className={styles.label}>实收金额：</span>
                    <span className={styles.large}>
                      {recordInfo.cashAmount
                        ? parseFloat(recordInfo.cashAmount).toFixed(2) + ' 元'
                        : '0.00 元'}
                    </span>
                  </div>
                </Col>
              </Row>
            </div>
          </div>
        </div>
      </Drawer>
    </>
  )
}
