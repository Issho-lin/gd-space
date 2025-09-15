/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-03 14:54:54
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Col, Row } from 'antd'
import styles from './detail.module.less'
import { TdWithCopy } from '@/components'
import type { ResScrapPages } from '@/api/facility/stash/scrap'

interface IP {
  data?: ResScrapPages
}
const Basic: React.FC<IP> = ({ data }) => {
  return (
    <div className={styles.basic}>
      <Row>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>申请人（工号）：</div>
            <div className={styles.value}>
              <TdWithCopy style={{ fontSize: '12px' }} padding={0}>
                {data?.creatorName + (data?.creatorCode ? '(' + data?.creatorCode + ')' : '') ||
                  '--'}
              </TdWithCopy>
            </div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>物料总数量：</div>
            <div className={styles.value}>{data?.materialTotal || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>审核人（工号）：</div>
            <div className={styles.value}>
              <TdWithCopy style={{ fontSize: '12px' }} padding={0}>
                {data?.approverName + (data?.approverCode ? '(' + data?.approverCode + ')' : '') ||
                  '--'}
              </TdWithCopy>
            </div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>所属部门：</div>
            <div className={styles.value}>{data?.projectName || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>联系方式：</div>
            <div className={styles.value}>{data?.contactInformation || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>出库仓库：</div>
            <div className={styles.value}>{data?.storehouseName || '--'}</div>
          </div>
        </Col>
        <Col span={16}>
          <div className={styles.item}>
            <div className={styles.label}>备注：</div>
            <div className={styles.value}>
              <TdWithCopy style={{ fontSize: '12px' }} padding={0}>
                {data?.remark || '--'}
              </TdWithCopy>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  )
}
export default Basic
