import type { ResQutoMonitorHour } from '@/api/energy/quota'
import Layout from '@/layouts/withCard'
import { Back, Icon, Modal, Table } from '@components'
import { useTranslation } from 'react-i18next'
import Chart from './chart'
import Title from '@/pages/community/access/overview/title'
import { useEffect, useMemo } from 'react'
import { Space } from 'antd'
import { useApi } from '@hooks'
import styles from './report.module.less'
import { exportPDF } from '@/utils/file'
interface IProps {
  data: ResQutoMonitorHour[]
  unit?: string
  id?: string
  dayTime?: string
  onCancel: () => void
}

const ReportModal: React.FC<IProps> = ({ data, unit, id, dayTime, onCancel }) => {
  const { t } = useTranslation('energy')

  const { useQuotaMonitorApi } = useApi('EnergyQuota')
  const { getQutoMonitorHour, monitorHour, getReportApi, reportData } = useQuotaMonitorApi()

  useEffect(() => {
    if (id && dayTime) {
      getQutoMonitorHour({
        quotaPlanId: +id,
        dayTime,
      })

      getReportApi({
        quotaPlanId: +id,
        dayTime,
      })
    }
  }, [dayTime, getQutoMonitorHour, getReportApi, id])

  const rstColumns = useMemo(() => {
    return [
      {
        key: 'timeRange',
        title: t('quota.monitor.time_range'),
      },
      {
        key: 'planEnergy',
        title: t('quota.monitor.plan_energy') + `（${unit}）`,
      },
      {
        key: 'actualEnergy',
        title: t('quota.monitor.actual_energy') + `（${unit}）`,
      },
      {
        key: 'deviationEnergy',
        title: t('quota.monitor.deviation_energy') + `（${unit}）`,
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
  }, [t, unit])

  useEffect(() => {
    if (monitorHour.length) {
      setTimeout(() => {
        const dom = document.getElementById('model-report-dom')
        if (dom) {
          exportPDF(dom, '报告')
        }
      }, 1000)
    }
  }, [monitorHour])

  return (
    <Layout
      content={<div className={styles.content} />}
      className={styles['asset-approval-report']}
    >
      <div className={styles.tool}>
        <Back dir="rtl" text={t('quota.monitor.report_title')} onBack={onCancel} />
      </div>

      <div className={styles['model-report']} id="model-report-dom">
        <div className={styles.header}>
          <div className={styles.planName}>{reportData?.planName}</div>
          <div className={styles.time}>
            {reportData?.startTime} - {reportData?.endTime}
          </div>

          <div className={styles.info}>
            <span>模型名称：{reportData?.modelName}</span>
            <span>诊断日期：{reportData?.dayTime}</span>
            <span>报告输出：{reportData?.creator}</span>
          </div>
        </div>
        <div className={styles.scoll}>
          <Title version={5}>实际能耗与计划对比</Title>
          <div className={styles.result}>
            逐时能耗与计划不一致，全日能耗与计划不一致
            <br />
            近30天有 {reportData?.abnormalDays?.length} 天出现相似情况：
            <br />
            {reportData?.abnormalDays?.join('、')}
          </div>
          <Title version={5}>用能趋势图</Title>
          {data && <Chart data={data} unit={unit} />}
          <Title version={5} style={{ marginBottom: 16 }}>
            运行能耗与计划对比
          </Title>
          <Table
            rowKey="timeRange"
            columns={rstColumns}
            dataSource={monitorHour}
            pagination={false}
            order
          />
        </div>
      </div>
    </Layout>
  )
}
export default ReportModal
