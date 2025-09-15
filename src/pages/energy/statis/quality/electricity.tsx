/*
 * @Author: linqibin
 * @Date: 2024-12-30 11:18:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-31 15:11:54
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from '@/layouts/withFixedLeft'
import Search from './search'
import Tree from './tree'
import { useApi } from '@hooks'
import { useEffect, useMemo, useState } from 'react'
import { Table } from '@components'
import Chart from './chart'

type DeviceParams = {
  productCode: string
  deviceCode: string
  deviceId: number
  deviceName: string
}

const ElectricityQualityAnalyse: React.FC = () => {
  const { useElectricityQualityApi } = useApi('EnergyStatis')
  const {
    getElectricityDataType,
    dataType,
    getEnergyModelDataType,
    columns,
    modelDataType,
    dataSource,
    loading,
    getElectricityQuality,
  } = useElectricityQualityApi()
  const [businessCode, setBusinessCode] = useState<string>()
  const [timeDimension, setTimeDimension] = useState('HOUR')
  const [timePeriod, setTimePeriod] = useState<string>()
  const [queryParams, setQueryParams] = useState<DeviceParams>()

  useEffect(() => {
    getElectricityDataType()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const onSearch = (v) => {
    console.log(v)
    setBusinessCode(v.businessCode)
    setTimeDimension(v.timeDimension)
    setTimePeriod(v.timePeriod)
  }

  useEffect(() => {
    if (businessCode) {
      getEnergyModelDataType({ businessCode })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [businessCode])

  const onChangeDevice = (node) => {
    setQueryParams(
      !!node
        ? {
            productCode: node?.productCode,
            deviceCode: node?.deviceCode,
            deviceId: node?.deviceId,
            deviceName: node?.deviceName,
          }
        : undefined,
    )
  }

  useEffect(() => {
    if (!queryParams || !businessCode || !timePeriod) {
      return
    }
    getElectricityQuality({
      ...queryParams,
      businessCode,
      timeDimension,
      timePeriod,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [businessCode, queryParams, timeDimension, timePeriod])

  const themeColor = useMemo(() => {
    return ['#f0693b', '#8abdff', '#3a5acb', '#42d2ea']
  }, [])

  return (
    <Layout
      tree={<Tree onChange={onChangeDevice} deviceType="power_smart_meter" />}
      treeContainerStyle={{ width: 'unset', minWidth: '220px' }}
    >
      <Search dataType={dataType} onChange={onSearch} />
      <Chart
        chartType="line"
        legends={modelDataType}
        data={!queryParams ? [] : dataSource}
        themeColor={themeColor}
      />
      <Table
        rowKey="timePeriod"
        columns={columns}
        dataSource={!queryParams ? [] : dataSource}
        loading={loading}
        order
        pagination={false}
      />
    </Layout>
  )
}
export default ElectricityQualityAnalyse
