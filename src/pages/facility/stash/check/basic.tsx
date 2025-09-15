/*
 * @Author: liuyue
 * @Date:   2023-06-05 17:07:14
 * @LastEditors: liuyue
 * @LastEditTime: 2023-07-19 10:25:14
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Col, Row } from 'antd'
import styles from './detail.module.less'
import { useCallback, useMemo } from 'react'
import { TdWithCopy } from '@/components'

interface IP {
  data: any
}
const Basic: React.FC<IP> = ({ data }) => {
  console.log(data)

  const handelPersonData = useCallback((employees, posts) => {
    let str = ''
    employees?.forEach((item: { employeeName: any }, index: number) => {
      str += `${item.employeeName}${index === employees.length - 1 ? '' : ','}`
    })
    posts?.forEach((item: { roleName: any }, index: number) => {
      str += `${item.roleName}${index === posts.length - 1 ? '' : ','}`
    })
    return str
  }, [])

  //盘点人
  const checkedPerson = useMemo(() => {
    return handelPersonData(data?.checkedByEmployees, data?.checkedByPosts)
  }, [data?.checkedByEmployees, data?.checkedByPosts, handelPersonData])

  //协助人
  const assistPerson = useMemo(() => {
    return handelPersonData(data?.assistEmployees, data?.assistPosts)
  }, [data?.assistEmployees, data?.assistPosts, handelPersonData])

  //审批人
  const approvePerson = useMemo(() => {
    return handelPersonData(data?.approveEmployees, data?.approvePosts)
  }, [data?.approveEmployees, data?.approvePosts, handelPersonData])

  return (
    <div className={styles.basic}>
      <Row>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>盘点仓库：</div>
            <TdWithCopy style={{ fontSize: '12px' }} padding={0}>
              {data?.storehouseName || '--'}
            </TdWithCopy>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>盘点类型：</div>
            <div className={styles.value}>{data?.inventoryTypeName || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>计划名称：</div>
            <TdWithCopy style={{ fontSize: '12px' }} padding={0}>
              {data?.planName || '--'}
            </TdWithCopy>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>开始时间：</div>
            <div className={styles.value}>{data?.startDate || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>结束时间：</div>
            <div className={styles.value}>{data?.endDate || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>盘点人：</div>
            <div className={styles.value}>{checkedPerson || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>协助人：</div>
            <div className={styles.value}>{assistPerson || '--'}</div>
          </div>
        </Col>
        <Col span={8}>
          <div className={styles.item}>
            <div className={styles.label}>审批人：</div>
            <div className={styles.value}>{approvePerson || '--'}</div>
          </div>
        </Col>
        <Col span={8} />
        <Col span={24}>
          <div className={styles.item}>
            <div className={styles.label}>备注：</div>
            <div className={styles.value}>{data?.remark || '--'}</div>
          </div>
        </Col>
      </Row>
    </div>
  )
}
export default Basic
