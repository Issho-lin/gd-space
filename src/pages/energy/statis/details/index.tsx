/*
 * @Author: linqibin
 * @Date: 2024-06-05 17:55:44
 * @LastEditors: linqibin
 * @LastEditTime: 2025-01-02 09:04:50
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/withFixedLeft'
import { Form, Tabs } from 'antd'
import ProjectSelect from '../../common/project'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import SearchForm from './search'
import { Button, FuncButton, NewTitle, Table } from '@components'
import { REPORT_TYPE_ENUM, REPORT_TYPE_NAME_MAP } from './const'
import LeftTree from './left'
import { useApi } from '@hooks'
import dayjs from 'dayjs'
import { exportExcelForTable } from '@/utils/file'
import ChartModal from './chartModal'

const defaultParams = {
  dateTime: dayjs().subtract(1, 'day'),
  timePeriod: ['00', '23'],
  // datePeriod: ['01', '30'],
  // monthPeriod: ['01', '12'],
}

const EnergyStatis: React.FC = () => {
  const items = useMemo(() => {
    return [
      { key: REPORT_TYPE_ENUM.DAY, tabKey: REPORT_TYPE_ENUM.DAY, label: '日报' },
      { key: REPORT_TYPE_ENUM.MONTH, tabKey: REPORT_TYPE_ENUM.MONTH, label: '月报' },
      { key: REPORT_TYPE_ENUM.YEAR, tabKey: REPORT_TYPE_ENUM.YEAR, label: '年报' },
    ]
  }, [])

  const [form] = Form.useForm()

  const [queryType, setQueryType] = useState<string>(REPORT_TYPE_ENUM.DAY)
  const [projectId, setProjectId] = useState<number>()
  const [unit, setUnit] = useState('')

  const { useEnergyStatisApi } = useApi('EnergyStatis')
  const { getEnergyConsumptionStatistics, dataList, setDataList, listLoading } =
    useEnergyStatisApi()

  const [subItemId, setSubItemId] = useState<number>()
  const [subItemName, setSubItemName] = useState<string>()
  const [energyTypeName, setEnergyTypeName] = useState<string>()

  const [queryParams, getQueryParams] = useReducer(() => {
    return form.getFieldsValue()
  }, defaultParams)

  const onChangeSubItem = useCallback(
    (id: number, item: any, typeItem: any) => {
      setSubItemId(id)
      setUnit(typeItem?.extra)
      setSubItemName(item?.title)
      setEnergyTypeName(typeItem?.label)
      if (!id) {
        setDataList([])
        form.setFieldsValue({
          ...defaultParams,
          timePeriod:
            queryType === REPORT_TYPE_ENUM.DAY
              ? ['00', '23']
              : queryType === REPORT_TYPE_ENUM.MONTH
              ? ['01', '30']
              : ['01', '12'],
        })
        return
      }
      console.log(id)
    },
    [form, queryType, setDataList],
  )

  const onChangeTab = (e) => {
    setQueryType(e)
    form.setFieldsValue({
      ...defaultParams,
      timePeriod:
        e === REPORT_TYPE_ENUM.DAY
          ? ['00', '23']
          : e === REPORT_TYPE_ENUM.MONTH
          ? ['01', '30']
          : ['01', '12'],
    })
    getQueryParams()
  }

  const searchParams = useMemo(() => {
    if (!subItemId) {
      return null
    }
    let params = {
      subItemId,
      dateType: queryType,
      dateTime: '',
      timePeriod: queryParams.timePeriod?.join('-'),
    }
    if (queryType === REPORT_TYPE_ENUM.DAY) {
      params = {
        ...params,
        dateTime: dayjs(queryParams.dateTime).format('YYYY-MM-DD'),
      }
    } else if (queryType === REPORT_TYPE_ENUM.MONTH) {
      params = {
        ...params,
        dateTime: dayjs(queryParams.dateTime).format('YYYY-MM'),
      }
    } else if (queryType === REPORT_TYPE_ENUM.YEAR) {
      params = {
        ...params,
        dateTime: dayjs(queryParams.dateTime).format('YYYY'),
      }
    }
    return params
  }, [queryParams, queryType, subItemId])

  useEffect(() => {
    console.log(searchParams)
    if (!searchParams) return
    getEnergyConsumptionStatistics(searchParams)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [searchParams])

  const onReset = () => {
    form.setFieldsValue({
      ...defaultParams,
      timePeriod:
        queryType === REPORT_TYPE_ENUM.DAY
          ? ['00', '23']
          : queryType === REPORT_TYPE_ENUM.MONTH
          ? ['01', '30']
          : ['01', '12'],
    })
    getQueryParams()
  }

  const columns = useMemo(() => {
    return [
      { key: 'dateTime', title: '时间' },
      { key: 'usedDegrees', title: `用量${unit ? `（${unit}）` : ''}` },
      { key: 'cost', title: '费用（元）' },
    ]
  }, [unit])

  const onExport = () => {
    // if (!searchParams) return
    // exportEnergyConsumptionStatistics(searchParams)
    exportExcelForTable(
      [
        {
          columns: columns as any,
          dataSource: dataList,
          sheetName: `${energyTypeName}_${subItemName}`,
        },
      ],
      `${energyTypeName}_${subItemName}-${REPORT_TYPE_NAME_MAP.get(queryType as any)}报`,
    )
  }

  const [showChart, setShowChart] = useState(false)

  const onChart = () => {
    setShowChart(true)
  }

  const chartData = useMemo(() => {
    return {
      xData: dataList.map((item) => item.dateTime),
      usedDegrees: dataList.map((item) => item.usedDegrees),
      cost: dataList.map((item) => item.cost),
    }
  }, [dataList])

  return (
    <Main
      tree={<LeftTree projectId={projectId} onChange={onChangeSubItem} />}
      treeContainerStyle={{ width: 'unset', minWidth: '220px' }}
    >
      <div style={{ paddingTop: 20 }}>
        <Tabs
          items={items}
          activeKey={queryType}
          onChange={onChangeTab}
          tabBarExtraContent={{
            right: <ProjectSelect value={projectId} onChange={setProjectId} />,
          }}
        />
        <NewTitle
          renderOperate={
            <FuncButton
              code={['export', 'chart']}
              render={{
                export: (
                  <Button type="primary" icon="export" onClick={onExport} disabled={!subItemId}>
                    导出
                  </Button>
                ),
                chart: (
                  <Button type="primary" icon="chart" onClick={onChart} disabled={!subItemId}>
                    图表
                  </Button>
                ),
              }}
            />
          }
          style={{ height: 'auto', marginBottom: 16 }}
        >
          <SearchForm form={form} type={queryType} onSearch={getQueryParams} onReset={onReset} />
        </NewTitle>
      </div>
      <Table
        rowKey="dateTime"
        columns={columns}
        dataSource={dataList}
        loading={listLoading}
        pagination={false}
        scrollY="calc(100vh - 350px)"
      />
      {!!subItemId && (
        <ChartModal
          visible={showChart}
          onClose={() => setShowChart(false)}
          unit={unit}
          data={chartData}
          subItemName={subItemName}
        />
      )}
    </Main>
  )
}
export default EnergyStatis
