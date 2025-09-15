/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-17 10:58:45
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Col, Row } from 'antd'
import styles from './detail.module.less'
import { TdWithCopy } from '@/components'

interface IP {
  data: any
}
const Basic: React.FC<IP> = ({ data }) => {
  console.log(data)

  return (
    <div className={styles.basic}>
      <Row>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>制单人：</div>
            <div className={styles.value}>
              <TdWithCopy style={{ fontSize: '12px' }} padding={0}>
                {(data?.creatorName ?? '') +
                  (data?.creatorCode ? '(' + data?.creatorCode + ')' : '') || '--'}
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
            <div className={styles.label}>物料总金额：</div>
            <div className={styles.value}>--</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>申请人（工号）：</div>
            <div className={styles.value}>
              <TdWithCopy style={{ fontSize: '12px' }} padding={0}>
                {(data?.applyerName ?? '') +
                  (data?.applyerCode ? '(' + data?.applyerCode + ')' : '') || '--'}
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
            <div className={styles.label}>申请仓库：</div>
            <div className={styles.value}>{data?.storehouseName || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>预计归还日期：</div>
            <div className={styles.value}>{data?.expectedReturnDate || '--'}</div>
          </div>
        </Col>
        <Col span={16}>
          <div className={styles.item}>
            <div className={styles.label}>借用原因：</div>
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
