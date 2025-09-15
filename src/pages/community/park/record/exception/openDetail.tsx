/*
 * @Author: liuyue
 * @Date: 2022-03-01 09:00:58
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 17:18:21
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { Drawer, ParkPanel, SubTitle } from '@/components'
import { Col, Row } from 'antd'
import styles from '../recordDetail.module.less'
import { statusOp, checkResultOp, openDetailMap } from '../const'

export const OpenDetail: React.FC<{
  visible?: boolean
  onClose?: () => void
  recordInfo: any
}> = ({ visible, onClose, recordInfo }) => {
  return (
    <>
      <Drawer open={visible} title="异常开闸详情" width={830} onClose={onClose} forceRender>
        <div className={styles['record-detail']}>
          <div className={styles.content}>
            <ParkPanel
              plate={recordInfo?.plate}
              data={openDetailMap(recordInfo)}
              span={12}
              plateOnly={true}
            />

            <SubTitle style={{ marginTop: 32, marginBottom: 18 }}>稽核情况</SubTitle>
            <Row gutter={[16, 16]}>
              <Col className="gutter-row" span={12}>
                <div>
                  <span className={styles.label}>稽核状态：</span>
                  <span className={styles.value}>{statusOp[recordInfo.status] || '--'}</span>
                </div>
              </Col>
              <Col className="gutter-row" span={12}>
                <div>
                  <span className={styles.label}>稽核结果：</span>
                  <span className={styles.value}>
                    {checkResultOp[recordInfo.checkResult] || '--'}
                  </span>
                </div>
              </Col>
              <Col className="gutter-row" span={12}>
                <div>
                  <span className={styles.label}>稽核时间：</span>
                  <span className={styles.value}>{recordInfo.checkTime || '--'}</span>
                </div>
              </Col>
              <Col className="gutter-row" span={12}>
                <div>
                  <span className={styles.label}>稽核人：</span>
                  <span className={styles.value}>{recordInfo.checkUserName || '--'}</span>
                </div>
              </Col>
            </Row>
          </div>
        </div>
      </Drawer>
    </>
  )
}
