/*
 * @Author: linqibin
 * @Date: 2024-04-30 14:29:50
 * @LastEditors: liuyue
 * @LastEditTime: 2025-01-08 17:24:07
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/withCard'
import styles from './detail.module.less'
import { Back, Icon, SubTitle, Table } from '@components'
import { useTranslation } from 'react-i18next'
import { Calendar, Card, DatePicker, Row, Space } from 'antd'
import { useParams } from 'react-router-dom'
import { useEffect, useMemo, useState } from 'react'
import { useApi, useLocation } from '@hooks'
import dayjs from 'dayjs'
import ChartModal from './chartModal'
import type { ResQutoMonitorHour } from '@/api/energy/quota'
import ReportModal from './report'

const ApprovalDetail: React.FC = () => {
  const { t } = useTranslation('energy')

  const params = useParams<{ id: string }>()
  const { query } = useLocation<{ time: string; unit: string }>()

  const { useQuotaMonitorApi } = useApi('EnergyQuota')
  const { getQutoMonitorHour, monitorHour } = useQuotaMonitorApi()

  const [dayTime, setDayTime] = useState<string>()

  useEffect(() => {
    console.log(params.id)
  }, [params.id])

  useEffect(() => {
    if (query.time) {
      setDayTime(query.time)
    }
  }, [query.time])

  const onDayChange = (v) => {
    setDayTime(dayjs(v).format('YYYY-MM-DD'))
  }

  useEffect(() => {
    if (params.id && dayTime) {
      getQutoMonitorHour({
        quotaPlanId: +params.id,
        dayTime,
      })
    }
  }, [dayTime, getQutoMonitorHour, params.id])

  const [visible, setVisible] = useState(false)

  const [reportVisible, setReportVisible] = useState(false)

  const rstColumns = useMemo(() => {
    return [
      {
        key: 'timeRange',
        title: t('quota.monitor.time_range'),
      },
      {
        key: 'planEnergy',
        title: t('quota.monitor.plan_energy') + `（${query.unit}）`,
      },
      {
        key: 'actualEnergy',
        title: t('quota.monitor.actual_energy') + `（${query.unit}）`,
      },
      {
        key: 'deviationEnergy',
        title: t('quota.monitor.deviation_energy') + `（${query.unit}）`,
      },
      {
        key: 'deviationRatio',
        title: t('quota.monitor.deviation_ratio'),
        render: (v, record: ResQutoMonitorHour) => {
          return (
            <Space>
              <span>{v ? `${v}%` : '--'}</span>
              {record.deviationHeight === 1 ? (
                <Icon name="rising" color="#ff4f51" />
              ) : record.deviationHeight === -1 ? (
                <Icon name="falling" color="#52c41a" />
              ) : null}
            </Space>
          )
        },
      },
    ]
  }, [query.unit, t])

  const onToday = () => {
    setDayTime(dayjs().format('YYYY-MM-DD'))
  }

  return (
    <Layout
      content={<div className={styles.content} />}
      className={styles['asset-approval-detail']}
    >
      {!reportVisible && (
        <>
          <div className={styles.left}>
            <div className={styles.tool}>
              <Back dir="rtl" text={t('approval.detail')} />
              <DatePicker
                value={dayTime ? dayjs(dayTime) : null}
                onChange={onDayChange}
                allowClear={false}
              />
            </div>
            <div className={styles['detail-list']}>
              <Row justify="space-between" align="middle" style={{ marginBottom: 16 }}>
                <SubTitle style={{ fontSize: 14 }}>{t('quota.monitor.result')}</SubTitle>

                <div>
                  <a onClick={() => setVisible(true)}>{t('quota.monitor.view_chart')}</a>
                  <a onClick={() => setReportVisible(true)} style={{ marginLeft: '16px' }}>
                    {t('quota.monitor.report_title')}
                  </a>
                </div>
              </Row>
              <Table
                rowKey="timeRange"
                columns={rstColumns}
                dataSource={monitorHour}
                pagination={false}
                order
              />
            </div>
          </div>
          <div className={styles.right}>
            <div className={styles.tool}>{t('quota.monitor.compare')}</div>
            <div style={{ padding: 16 }} className={styles.calendar}>
              <Card bodyStyle={{ padding: 0 }}>
                <a className={styles.today} onClick={onToday}>
                  今天
                </a>
                <Calendar
                  fullscreen={false}
                  value={dayTime ? dayjs(dayTime) : undefined}
                  onChange={onDayChange}
                />
              </Card>
            </div>
          </div>
          <ChartModal
            data={monitorHour as any}
            unit={query.unit}
            visible={visible}
            onCancel={() => setVisible(false)}
          />
        </>
      )}

      {reportVisible && (
        <ReportModal
          data={monitorHour as any}
          unit={query.unit}
          onCancel={() => setReportVisible(false)}
          id={params.id}
          dayTime={dayTime}
        />
      )}
    </Layout>
  )
}
export default ApprovalDetail
