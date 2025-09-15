/*
 * @Author: liuyue
 * @Date: 2022-02-24 14:48:50
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-03 14:45:22
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { Drawer, Icon, PreviewImg } from '@/components'
import { Col, Row } from 'antd'
import { useApi } from '@/hooks'
import styles from './detail.module.less'
import type { OpenLogType } from '@/api/community/access/record'
import { useEffect } from 'react'

export const Detail: React.FC<{
  visible?: boolean
  onClose?: () => void
  recordInfo?: OpenLogType
}> = ({ visible, onClose, recordInfo }) => {
  const { useAccessOpenRecordApi } = useApi('AccessRecord')
  const { fetchOpenLogDetail, picUrl, setPicUrl } = useAccessOpenRecordApi()

  useEffect(() => {
    if (!recordInfo?.logId) {
      return
    }
    fetchOpenLogDetail({ logId: recordInfo.logId })
  }, [fetchOpenLogDetail, recordInfo?.logId])

  useEffect(() => {
    if (!visible) {
      setPicUrl('')
    }
  }, [setPicUrl, visible])

  if (!recordInfo) {
    return null
  }
  return (
    <>
      <Drawer visible={visible} title={'开门记录详情'} width={750} onClose={onClose} forceRender>
        <div className={styles['record-detail']}>
          <div className={styles.info}>
            <h3 className={styles.title}>设备信息</h3>
            <Row gutter={[16, 16]}>
              <Col className="gutter-row" span={12}>
                <div>
                  <span className={styles.label}>项目名称：</span>
                  <span className={styles.value}>{recordInfo.projectName}</span>
                </div>
              </Col>
              <Col className="gutter-row" span={12}>
                <div>
                  <span className={styles.label}>设备ID: </span>
                  <span className={styles.value}>{recordInfo.deviceId || '--'}</span>
                </div>
              </Col>
              <Col className="gutter-row" span={12}>
                <div>
                  <span className={styles.label}>设备名称：</span>
                  <span className={styles.value}>{recordInfo.deviceName || '--'}</span>
                </div>
              </Col>
            </Row>

            <div className={styles.line} />
            <h3 className={styles.title}>开门详情</h3>

            <Row gutter={[16, 16]}>
              <Col className="gutter-row" span={12}>
                <div className={styles.b_l}>
                  <span className={styles.label}>用户姓名：</span>
                  <span className={styles.value}>{recordInfo.userName || '--'}</span>
                </div>

                <div className={styles.b_l}>
                  <span className={styles.label}>开门方式：</span>
                  <span className={styles.value}>{recordInfo.openModeName || '--'}</span>
                </div>

                <div className={styles.b_l}>
                  <span className={styles.label}>开门时间：</span>
                  <span className={styles.value}>{recordInfo.openTime || '--'}</span>
                </div>

                <div className={styles.b_l}>
                  <span className={styles.label}>用户类型：</span>
                  <span className={styles.value}>{recordInfo.userTypeName || '--'}</span>
                </div>

                <div className={styles.b_l}>
                  <span className={styles.label}>位置：</span>
                  <span className={styles.value}>{recordInfo.buildName || '--'}</span>
                </div>
              </Col>
              <Col className="gutter-row" span={12}>
                <div className={styles.b_r}>
                  <span className={styles.label}>抓拍图片：</span>
                  <span className={styles.value}>
                    {!!picUrl && (
                      <PreviewImg src={picUrl} objectFit="contain" width={123} height={164} />
                    )}
                    {!picUrl && (
                      <div className={styles.nodata}>
                        <Icon name="pic" color="#D3E9FB" size={30} />
                        暂无图片
                      </div>
                    )}
                  </span>
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </Drawer>
    </>
  )
}
