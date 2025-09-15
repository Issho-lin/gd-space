/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-25 11:43:15
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Col, Row } from 'antd'
import styles from './detail.module.less'
import { workOrderSourceOp } from './const'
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
            <div className={styles.label}>记录编号：</div>
            <div className={styles.value}>
              <TdWithCopy style={{ fontSize: '12px' }} padding={0}>
                {data?.recordNumber || '--'}
              </TdWithCopy>
            </div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>申请人：</div>
            <div className={styles.value}>{data?.applicantName || '--'}</div>
          </div>
        </Col>
        {/* <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>所属部门：</div>
            <div className={styles.value}>{'--'}</div>
          </div>
        </Col> */}
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>领用仓库：</div>
            <div className={styles.value}>{data?.storehouseName || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>申请数量：</div>
            <div className={styles.value}>{data?.materialApplyNum || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>
              {data.processStatus === 1 ? '待出入库数量' : '出入库数量'}：
            </div>
            <div className={styles.value}>{data?.outBoundQty || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>工单编号：</div>
            <TdWithCopy style={{ fontSize: '12px' }} padding={0}>
              {data?.workOrderNumber || '--'}
            </TdWithCopy>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>详情描述：</div>
            <div className={styles.value}>{data?.details || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>起单来源：</div>
            <div className={styles.value}>
              {data?.orderSource ? (data?.orderSource === 1 ? '内部' : '客户') : '--'}
            </div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>工单来源：</div>
            <div className={styles.value}>
              {workOrderSourceOp.find((item: any) => item.value === data?.workOrderSource)?.label ||
                '--'}
            </div>
          </div>
        </Col>
      </Row>
    </div>
  )
}
export default Basic
