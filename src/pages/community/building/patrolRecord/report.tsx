/*
 * @Author: liuyue
 * @Date: 2022-04-28 17:03:39
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 17:02:30
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { Icon, Button, Table, FuncButton } from '@/components'
import styles from './report.module.less'
import { Pie } from '@/components/charts'
import { useEffect, useMemo } from 'react'
import React from 'react'
import { reportColumns } from './const'
import { exportPDF } from '@/utils/file'
import { useApi } from '@/hooks'

const Report: React.FC<{
  visibility: boolean
  hideReport: () => void
  projectId?: any
  projectName?: any
  date?: any
  dateName?: string
  inspectionRecordId?: number
}> = ({ visibility, hideReport, projectId, projectName, date, dateName, inspectionRecordId }) => {
  const { useInspectionReportAPi } = useApi('PatrolRecord')
  const { inspectionReport, setInspectionReport, fetchInspectionReport } = useInspectionReportAPi()

  useEffect(() => {
    if (visibility && projectId && date && inspectionRecordId) {
      fetchInspectionReport({
        systemProjectId: projectId,
        inspectionDate: date,
        inspectionRecordId,
      })
    } else {
      setInspectionReport({})
    }
  }, [date, fetchInspectionReport, inspectionRecordId, projectId, setInspectionReport, visibility])

  const pieData = useMemo(() => {
    return [
      { value: inspectionReport?.totalFault || 0, name: '异常' },
      { value: inspectionReport?.totalNormal || 0, name: '正常' },
    ]
  }, [inspectionReport])

  const pieOption = useMemo(() => {
    return {
      tooltip: {
        trigger: 'item',
        padding: 0,
        borderWidth: 0,
        show: false,
      },
      legend: {
        left: '35%',
        top: 'center',
        orient: 'horizontal',
        icon: 'circle',
        itemHeight: 6,
        itemWidth: 6,
        itemGap: 20,
        width: 30,
        formatter: (name: any) => {
          const value = pieData.filter((item: any) => item.name === name)[0].value
          return name + ' ' + value
        },
        textStyle: {
          fontSize: 13,
          color: '#3B3939',
        },
      },
      color: ['#FF4446', '#8DDA98'],
      series: [
        {
          name: '',
          type: 'pie',
          radius: ['50%', '70%'],
          center: ['16%', '50%'],
          label: {
            show: true,
            position: 'center',
            formatter: `{per|${inspectionReport?.totalItem || 0}}\n{b|检查项}`,
            rich: {
              per: {
                fontSize: 16,
                color: '#3B3939',
                fontWeight: 600,
                lineHeight: 16,
              },
              b: {
                fontSize: 12,
                color: '#3B3939',
                fontWeight: 400,
              },
            },
          },
          data: pieData,
        },
      ],
    }
  }, [inspectionReport, pieData])

  return (
    <div className={styles.report} style={{ display: visibility ? 'block' : 'none' }}>
      <div className={styles.top}>
        <div className={styles.title}>
          <Icon
            name="back"
            color="#F46143"
            onClick={() => {
              hideReport()
            }}
          />
          <span>巡检报告</span>
        </div>

        <FuncButton
          code={['export']}
          render={{
            export: (
              <Button
                type="primary"
                icon="patrolExport"
                onClick={() => {
                  const node = document.getElementById('patrol-report-dom')
                  if (!node) {
                    return
                  }
                  exportPDF(node, '巡检报告')
                }}
              >
                导出PDF
              </Button>
            ),
          }}
        />
      </div>

      <div className={styles.main} id="patrol-report-dom">
        <div className={styles.title}>每日一键巡检报告</div>
        <div className={styles.top}>
          <div>项目名称：{projectName}</div>
          <div>报告时间：{dateName}</div>
        </div>
        <div className={styles.center}>
          <div className={styles.info}>
            <Pie option={pieOption} height="100%" width="100%" />
          </div>
          <div className={styles.info}>
            <div className={styles.item}>
              <span className={styles.label}>巡检次数：</span>
              <span className={styles.value}>{inspectionReport?.inspectionCount || 0}次</span>
            </div>
            <div className={styles.item}>
              <span className={styles.label}>异常项：</span>
              <span className={styles.value}>{inspectionReport?.totalFault || 0}项</span>
            </div>
          </div>
          <div className={styles.info}>
            <div className={styles.item}>
              <span className={styles.label}>检查项：</span>
              <span className={styles.value}>{inspectionReport?.totalItem || 0}项</span>
            </div>
            <div className={styles.item}>
              <span className={styles.label}>巡检类型：</span>
              <span className={styles.value}>{inspectionReport?.inspectionTypeName || '--'}</span>
            </div>
          </div>
        </div>
        <Table
          columns={reportColumns}
          dataSource={inspectionReport?.platformInspectionReportVOList || []}
          rowKey={(record) => record.areaId}
          pagination={false}
        />
      </div>
    </div>
  )
}
export default Report
