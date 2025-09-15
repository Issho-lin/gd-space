/*
 * @Author: linqibin
 * @Date: 2024-06-06 16:33:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-26 16:02:36
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import SearchForm from './search'
import { Form, FuncButton, NewTitle, Table } from '@components'
import ProjectSelect from '../common/project'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import styles from './index.module.less'
import { Row } from 'antd'
import dayjs from 'dayjs'
import { useApi } from '@hooks'
import { exportExcelForTable } from '@/utils/file'

const EnergyReport: React.FC = () => {
  const { useEnergyReportApi } = useApi('EnergyReport')
  const { getEnergyConsumptionReport, data, loading } = useEnergyReportApi()

  const [projectId, setProjectId] = useState<number>()
  const [form] = Form.useForm()

  const [unit, setUnit] = useState('')

  const [queryParams, getQueryParams] = useReducer(() => {
    const [startTime, endTime] =
      form.getFieldValue('time')?.map((item) => dayjs(item).format('YYYY-MM-DD')) ?? []
    return {
      ...form.getFieldsValue(),
      startTime,
      endTime,
    }
  }, {})

  const columns = useMemo(() => {
    return [
      { key: 'key', title: '序号', width: 60, exportWidth: 20 },
      { key: 'subItemName', title: '名称' },
      { key: 'startTime', title: '开始时间' },
      { key: 'endTime', title: '结束时间' },
      { key: 'usedDegrees', title: `用量${unit ? `（${unit}）` : ''}` },
      { key: 'cost', title: '费用（元）' },
    ]
  }, [unit])

  const onSearch = useCallback((u: string) => {
    getQueryParams()
    setUnit(u)
  }, [])

  useEffect(() => {
    getQueryParams()
  }, [getQueryParams])

  useEffect(() => {
    getEnergyConsumptionReport({
      modelId: queryParams.energyModelId,
      subItemId: queryParams.energyModelSubItemId,
      startTime: queryParams.startTime,
      endTime: queryParams.endTime,
    })
    console.log(queryParams)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams])

  const currentItem = useMemo(() => {
    return data?.[0]
  }, [data])

  const dataSource = useMemo(() => {
    return data?.filter((_, idx) => idx > 0)?.map((item, idx) => ({ ...item, key: idx + 1 }))
  }, [data])

  const onExport = () => {
    // if (!searchParams) return
    // exportEnergyConsumptionStatistics(searchParams)
    exportExcelForTable(
      [
        {
          columns: columns as any,
          dataSource: dataSource ?? [],
          sheetName: '能耗报表',
        },
      ],
      '能耗报表',
    )
  }

  return (
    <Main>
      <NewTitle
        renderOperate={<ProjectSelect value={projectId} onChange={setProjectId} divider={false} />}
      >
        <SearchForm form={form} projectId={projectId} onSearch={onSearch} />
      </NewTitle>
      {!!currentItem && (
        <div className={styles.statis}>
          <span className={styles.item}>
            {currentItem.subItemName}： {currentItem.usedDegrees} {currentItem.basicUnitKwh}
            &nbsp;&nbsp;&nbsp;&nbsp;费用：{currentItem.cost} 元
          </span>
        </div>
      )}
      <Row justify="end" style={{ marginBottom: 16 }}>
        <FuncButton code={['export']} onClick={onExport} />
      </Row>
      <Table
        columns={columns}
        dataSource={dataSource ?? []}
        loading={loading}
        pagination={false}
        scrollY="calc(100vh - 350px)"
      />
    </Main>
  )
}
export default EnergyReport
