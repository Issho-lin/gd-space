/*
 * @Author: linqibin
 * @Date: 2022-02-28 11:53:16
 * @LastEditors: linqibin
 * @LastEditTime: 2022-05-12 09:34:55
 * @Description: 财务稽核详情
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useMemo, useState } from 'react'
import { Drawer, Form, Table } from '@/components'
import { Col, Row } from 'antd'
import { useApi } from '@/hooks'
import { detailFormData, tempDetailColumns, cardDetailColumns } from './const'
import styles from './detail.module.less'
import type { FormInstanceType } from '@/components/form/type'
import dayjs from 'dayjs'

type PropsType = {
  visible: boolean
  onClose?: () => void
  form: FormInstanceType
  parkId?: number
  parkingLotId?: string
  dayTime?: string
  operatorId?: number
  auditType: string
}

export default function ({
  visible,
  onClose,
  form,
  auditType,
  parkId,
  parkingLotId,
  dayTime,
  operatorId,
}: PropsType) {
  const { useParkTempAuditApi, useParkCardAuditApi } = useApi('ParkFinance')
  const { fetchTempAuditDetail, tempAuditDetail, tempDetailTotal, setTempAuditDetail, detailLoading: tempLoading } =
    useParkTempAuditApi()
  const { fetchCardAuditDetail, cardAuditDetail, cardDetailTotal, setCardAuditDetail, detailLoading: cardLoading } =
    useParkCardAuditApi()

  const [pageIdx, setPageIdx] = useState(1)

  const data = useMemo(() => {
    if (auditType.includes('temp')) {
      return {
        dataSource: tempAuditDetail,
        total: tempDetailTotal,
        columns: tempDetailColumns,
      }
    }
    return {
      dataSource: cardAuditDetail,
      total: cardDetailTotal,
      columns: cardDetailColumns,
    }
  }, [cardAuditDetail, cardDetailTotal, auditType, tempAuditDetail, tempDetailTotal])

  useEffect(() => {
    if (!dayTime || !operatorId) {
      return
    }
    const params = {
      pageNum: pageIdx,
      pageSize: 10,
      dayTime: dayjs(dayTime).format('YYYY-MM-DD'),
      operatorId,
    }
    if (auditType.includes('temp')) {
      if (!parkId) {
        return
      }
      fetchTempAuditDetail({
        ...params,
        parkId,
      })
    } else {
      if (!parkingLotId) {
        return
      }
      fetchCardAuditDetail({
        ...params,
        parkingLotId,
      })
    }
  }, [
    dayTime,
    fetchCardAuditDetail,
    fetchTempAuditDetail,
    operatorId,
    pageIdx,
    parkId,
    parkingLotId,
    auditType,
  ])

  useEffect(() => {
    if (!visible) {
      setPageIdx(1)
      const table = document.querySelector('#audit-detail-table .ant-table-content')
      table?.scrollTo(0, 0)
    }
  }, [setCardAuditDetail, setTempAuditDetail, visible])

  return (
    <Drawer
      visible={visible}
      onClose={onClose}
      width={1090}
      title="稽核详情"
      subtitle={form.getFieldValue('operatorName')}
      forceRender
    >
      <Form
        form={form}
        className={styles.form}
        layout={{ labelCol: { span: 0 }, wrapperCol: { span: 24 } }}
      >
        <Row>
          {detailFormData.map((item) => (
            <Col span={item.span} key={item.key}>
              <Form.Item>
                <span className={styles.item}>
                  <label>{item.label}：</label>
                  <i>
                    {item.prefix}
                    {form.getFieldValue(item.name)}
                  </i>
                </span>
              </Form.Item>
            </Col>
          ))}
        </Row>
      </Form>
      <Table
        id="audit-detail-table"
        rowKey="id"
        columns={data.columns}
        dataSource={data.dataSource}
        total={data.total}
        // @ts-ignore
        onChange={setPageIdx}
        current={pageIdx}
        scrollX="max-content"
        loading={auditType === 'card' ? cardLoading : tempLoading}
      />
    </Drawer>
  )
}
