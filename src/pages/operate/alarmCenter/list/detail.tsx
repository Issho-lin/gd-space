/*
 * @Author: liuyue
 * @Date: 2023-01-09 16:44:27
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 14:15:22
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Drawer, Icon, PreviewImg, SubTitle } from '@/components'
import { Col, Row } from 'antd'
import { InvadeDetailData, _detailData, alarmOptions } from './const'
import styles from './detail.module.less'
import { useMemo } from 'react'
import { Link } from 'react-router-dom'
import Video from './video'

export const Detail: React.FC<{
  visible: boolean
  onClose?: () => void
  detailData: any
  isInvadeAlarm: boolean
  deviceId?: number
}> = ({ visible, onClose, detailData, isInvadeAlarm, deviceId }) => {
  const detailDataInfo = useMemo(() => {
    return isInvadeAlarm ? InvadeDetailData : _detailData
  }, [isInvadeAlarm])

  // console.log(detailDataInfo, detailData)
  return (
    <>
      <Drawer open={visible} width={830} onClose={onClose} forceRender title={'返回'}>
        <SubTitle style={{ marginTop: 20, marginBottom: 20 }}>告警详情</SubTitle>
        <Row>
          {detailDataInfo.map((item, idx) => {
            if (item.label === '现场画面') {
              return (
                // eslint-disable-next-line react/no-array-index-key
                <Col span={24} key={idx}>
                  <div className={styles.item}>
                    <div className={styles.label}>{item.label}：</div>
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
            } else if (item.label === '消警状态') {
              return (
                // eslint-disable-next-line react/no-array-index-key
                <Col span={12} key={idx}>
                  <div className={styles.item}>
                    <div className={styles.label}>{item.label}：</div>
                    <div className={styles.value}>
                      {isInvadeAlarm
                        ? alarmOptions.filter(
                            (items: any) => items.value === detailData.handlingStatus,
                          )[0]?.label
                        : detailData[item.value]}
                    </div>
                  </div>
                </Col>
              )
            } else {
              return (
                // eslint-disable-next-line react/no-array-index-key
                <Col span={12} key={idx}>
                  <div className={styles.item}>
                    <div className={styles.label}>{item.label}：</div>
                    <div className={styles.value}>{detailData[item.value] || '--'}</div>
                  </div>
                </Col>
              )
            }
          })}
          {detailData.subCategoryId === 'video_monitoring' && (
            <Col span={24}>
              <div className={styles.item}>
                <div className={styles.label}>实时视频：</div>
                <div className={styles.value}>
                  <Video id={deviceId} visible={visible} />
                </div>
              </div>
            </Col>
          )}
        </Row>
        <SubTitle style={{ marginTop: 30, marginBottom: 20 }}>消警记录</SubTitle>

        <Row>
          <Col span={12}>
            <div className={styles.item}>
              <div className={styles.label}>操作人：</div>
              <div className={styles.value}>{detailData?.dealName || '--'}</div>
            </div>
          </Col>
          <Col span={12}>
            <div className={styles.item}>
              <div className={styles.label}>消警时间：</div>
              <div className={styles.value}>{detailData?.dealTime}</div>
            </div>
          </Col>
          <Col span={12}>
            <div className={styles.item}>
              <div className={styles.label}>消警说明：</div>
              <div className={styles.value}>{detailData?.fireAlarmReasonsRemak || '--'}</div>
            </div>
          </Col>
        </Row>
        {!!detailData?.workOrderId && (
          <SubTitle style={{ marginTop: 30, marginBottom: 20 }}>
            工单详情{' '}
            <Link
              style={{ marginLeft: 20 }}
              to={`/facilities/workOrder/pool/3?projectId=${detailData?.projectId}&id=${detailData?.workOrderId}&typeCode=GJGD000002`}
            >
              查看
            </Link>
          </SubTitle>
        )}
      </Drawer>
    </>
  )
}
