/*
 * @Author: linqibin
 * @Date: 2024-11-05 16:30:15
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-18 11:13:43
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/detail'
import styles from './detail.module.less'
import { Input, Row, Steps } from 'antd'
import { Button, Descriptions, Table } from '@components'
import { orderDetailColumns, orderInfoColumns, refundInfoColumns } from './const'
import { useEffect, useMemo, useState } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { useApi, useLocation } from '@hooks'
import { useUserStore } from '@store/user'

const StadiumOrderDetail: React.FC = () => {
  const { orderId } = useParams<{ orderId: string }>()
  const { query } = useLocation<{ categoryId: string }>()
  const {
    ZoneStadium: { useOrderApi },
  } = useApi('Zone')
  const {
    getOrderDetail,
    orderDetail,
    orderFlows,
    detailRecords,
    approvalLoading,
    refundApproval,
  } = useOrderApi()

  useEffect(() => {
    if (!orderId) {
      return
    }
    getOrderDetail({ orderId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [orderId])

  const columns = useMemo(() => {
    if (orderDetail?.payStatus === 'refunded' || orderDetail?.payStatus === 'refunding') {
      return refundInfoColumns
    }
    return orderInfoColumns
  }, [orderDetail?.payStatus])

  const imagePath = useUserStore((state) => state.imagePath)

  const [approvalResult, setApprovalResult] = useState<string>()
  const [approvalStatus, setApprovalStatus] = useState<number>()
  const [isError, setIsError] = useState<boolean>()
  const onApproval = (status: number) => {
    setApprovalStatus(status)
    if (status === 2 && !approvalResult) {
      setIsError(true)
      return
    }
    setIsError(false)

    if (!orderId) return

    refundApproval(
      {
        orderId,
        approvalStatus: status,
        approvalResult,
      },
      () => {
        getOrderDetail({ orderId })
      },
    )
  }

  const onInput = (e) => {
    const { value } = e.target
    if (value) {
      setIsError(false)
    }
    setApprovalResult(value)
  }

  const navigate = useNavigate()

  const onBack = () => {
    navigate(location.pathname.replace(`/${orderId}`, '') + '?activeKey=' + query.categoryId)
  }

  return (
    <Layout
      title="订单详情"
      onBack={onBack}
      footer={
        orderDetail?.payStatus === 'refunding' ? (
          <Row justify="center" style={{ width: '100%' }}>
            <Button.Group>
              <Button
                size="large"
                style={{ width: 130 }}
                onClick={() => onApproval(2)}
                loading={approvalStatus === 2 && approvalLoading}
              >
                拒绝申请
              </Button>
              <Button
                size="large"
                style={{ width: 130, marginLeft: 12 }}
                type="primary"
                onClick={() => onApproval(1)}
                loading={approvalStatus === 1 && approvalLoading}
              >
                审批通过
              </Button>
            </Button.Group>
          </Row>
        ) : null
      }
    >
      <div className={styles.content}>
        <div className={styles.title}>订单信息</div>
        <Row justify="center" className={styles.box}>
          <Descriptions>
            {columns.map((item) => (
              <Descriptions.Item key={item.key} label={item.title} span={item.span}>
                {orderDetail?.[item.key]
                  ? item.render
                    ? item.render(orderDetail[item.key], imagePath)
                    : orderDetail[item.key]
                  : '--'}
              </Descriptions.Item>
            ))}
          </Descriptions>
        </Row>
        <div className={styles.title}>流程进度</div>
        <Row justify="center" className={styles.box}>
          <Steps current={orderFlows.length - 1} labelPlacement="vertical" items={orderFlows} />
        </Row>
        <div className={styles.title}>订单明细</div>
        <div className={styles.box}>
          <Table
            rowKey="id"
            columns={orderDetailColumns}
            dataSource={detailRecords}
            pagination={false}
          />
        </div>
        {orderDetail?.payStatus === 'refunding' && (
          <>
            <div className={styles.title}>审批处理</div>
            <div className={styles.box}>
              <label style={{ marginBottom: 16, paddingLeft: 8, display: 'block' }}>备注：</label>
              <Input.TextArea
                rows={6}
                value={approvalResult}
                onChange={onInput}
                status={isError ? 'error' : ''}
              />
              {isError && <div style={{ color: 'red' }}>请填写拒绝申请的备注</div>}
            </div>
          </>
        )}
      </div>
    </Layout>
  )
}
export default StadiumOrderDetail
