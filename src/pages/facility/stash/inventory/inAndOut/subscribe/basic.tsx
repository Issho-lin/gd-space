/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: linqibin
 * @LastEditTime: 2023-08-08 16:34:44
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
            <div className={styles.label}>申请人（工号）：</div>
            <div className={styles.value}>
              <TdWithCopy style={{ fontSize: '12px' }} padding={0}>
                {data?.applicantName +
                  (data?.applicantName ? '(' + data?.applicantCode + ')' : '') || '--'}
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
            <div className={styles.value}>{data?.applicantPhone || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>物料总数量：</div>
            <div className={styles.value}>{data?.bugTotal || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>物料金额：</div>
            <div className={styles.value}>{data?.totalPrice || '--'}</div>
          </div>
        </Col>

        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>申购类型：</div>
            <div className={styles.value}>{data?.typeName || '--'}</div>
          </div>
        </Col>

        <Col span={16}>
          <div className={styles.item}>
            <div className={styles.label}>物料用途：</div>
            <div className={styles.value}>
              <TdWithCopy style={{ fontSize: '12px' }} padding={0}>
                {data?.buyDesc || '--'}
              </TdWithCopy>
            </div>
          </div>
        </Col>
      </Row>
    </div>
  )
}
export default Basic
