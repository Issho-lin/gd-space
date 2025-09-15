/*
 * @Author: liuyue
 * @Date: 2023-06-26 16:11:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-29 18:16:08
 * @Description: 仓库总览
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, SubTitle, Table } from '@/components'
import { DatePicker, Row } from 'antd'
import SearchForm from './search'
import Statis from './statis'
import Chart from './chart'
import styles from './index.module.less'
import { columns1, columns2, columns3 } from './const'
import { useEffect, useState } from 'react'
import { useApi } from '@/hooks'
import dayjs from 'dayjs'
import { Link } from 'react-router-dom'
import Main from '@/layouts/main'

const Overview: React.FC = () => {
  const {
    StashOverview: { useStashOverviewApi },
  } = useApi('Facility')
  const {
    getStagnantPeriodMaterial,
    stagnantPeriodMaterial,
    getStashWarning,
    stashWarning,
    getInOutBoundTrend,
    xAxis,
    series,
    getDueMaterial,
    dueMaterial,
    getStashBasicStatistics,
    basicStatistics,
  } = useStashOverviewApi()

  const [searchForm] = Form.useForm()
  const [queryParams, setQueryParams] = useState<any>()
  const [startTime, setStartTime] = useState(dayjs().subtract(6, 'day'))
  const [endTime, setEndTime] = useState(dayjs())

  const onSearch = (params: any) => {
    setQueryParams(params)
  }

  const onReset = () => {
    setQueryParams(undefined)
  }

  useEffect(() => {
    getStagnantPeriodMaterial(queryParams)
  }, [getStagnantPeriodMaterial, queryParams])

  useEffect(() => {
    getStashWarning(queryParams)
  }, [getStashWarning, queryParams])

  useEffect(() => {
    getInOutBoundTrend({
      ...queryParams,
      startTime: dayjs(startTime).format('YYYY-MM-DD'),
      endTime: dayjs(endTime).format('YYYY-MM-DD'),
    })
  }, [endTime, getInOutBoundTrend, queryParams, startTime])

  useEffect(() => {
    getDueMaterial(queryParams)
  }, [getDueMaterial, queryParams])

  const onChangeDateRange = (dates: any) => {
    setStartTime(dates[0])
    setEndTime(dates[1])
  }

  useEffect(() => {
    getStashBasicStatistics(queryParams)
  }, [getStashBasicStatistics, queryParams])

  return (
    <Main>
      <Row justify="space-between" align="middle" style={{ paddingTop: 36, paddingBottom: 22 }}>
        <SubTitle style={{ fontSize: 16 }}>仓库总览</SubTitle>
        <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
      </Row>
      <Statis data={basicStatistics} />
      <div className={styles.content}>
        <div className={styles.left}>
          <Row justify="space-between" align="middle" style={{ marginBottom: 20 }}>
            <div className={styles.title} style={{ marginBottom: 0 }}>
              出入库趋势
            </div>
            <DatePicker.RangePicker
              allowClear={false}
              value={[startTime, endTime]}
              onChange={onChangeDateRange}
            />
          </Row>
          <Chart xAxis={xAxis} data={series} />
          <div className={styles.title} style={{ marginTop: 46 }}>
            到期物料
          </div>
          <Table
            rowKey="index"
            columns={columns3}
            dataSource={dueMaterial}
            pagination={false}
            scrollY={dueMaterial.length > 5 ? 240 : undefined}
          />
        </div>
        <div className={styles.right}>
          <div className={styles.title}>
            库存预警
            <Link to="/facilities/stash/inventory/materielInfo">更多</Link>
          </div>
          <Table
            rowKey="storehouseId"
            columns={columns2}
            dataSource={stashWarning}
            pagination={false}
            scrollY={stashWarning.length > 7 ? 346 : undefined}
          />
          <div className={styles.title} style={{ marginTop: 46 }}>
            呆滞品
          </div>
          <Table
            rowKey="storehouseId"
            columns={columns1}
            dataSource={stagnantPeriodMaterial}
            pagination={false}
            scrollY={stagnantPeriodMaterial.length > 5 ? 240 : undefined}
          />
        </div>
      </div>
    </Main>
  )
}

export default Overview
