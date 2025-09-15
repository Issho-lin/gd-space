import Main from '@/layouts/detail'
import {
  Button,
  ButtonSeries,
  Empty,
  FuncButton,
  Icon,
  Loading,
  NewTitle,
  Select,
  Table,
} from '@components'
import Chart from './chart'
import { DatePicker, Divider, Form, Space, Tabs } from 'antd'
import { useEffect, useMemo, useReducer, useState } from 'react'
import dayjs from 'dayjs'
import { useApi, useLocation } from '@hooks'
import { useNavigate, useParams } from 'react-router-dom'

const HistoryData: React.FC = () => {
  const [activeKey, setActiveKey] = useState<string>('table')

  const { useDeviceManageApi } = useApi('DeviceManage')
  const { fetchDeviceList, deviceList } = useDeviceManageApi()

  const { query } = useLocation<{ productId: string; categoryId: string; subCategoryId: string }>()
  const { id } = useParams<{ id: string }>()
  const [form] = Form.useForm()
  const deviceId = Form.useWatch('deviceId', form)

  const [queryParams, getQueryParams] = useReducer(
    () => {
      const { time, deviceId: devId } = form.getFieldsValue()
      const device = deviceList.find((item) => item.id === devId)
      const deviceParams = {
        deviceId: device?.deviceId,
        productCode: device?.productCode,
        deviceType: device?.typeCode,
        deviceCode: device?.deviceCode,
        projectId: device?.projectId,
      }
      if (!time) {
        return { ...deviceParams }
      }
      const [startTime, endTime] = time.map((item: any) =>
        dayjs(item).format('YYYY-MM-DD HH:mm:ss'),
      )
      return {
        startTime,
        endTime,
        ...deviceParams,
      }
    },
    {
      startTime: undefined,
      endTime: undefined,
      deviceId: undefined,
      productCode: undefined,
      deviceType: undefined,
      deviceCode: undefined,
      projectId: undefined,
    },
  )

  useEffect(() => {
    if (query.productId) {
      fetchDeviceList({ productId: +query.productId, pageNum: 1, pageSize: 10000 })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query.productId])

  const curDevice = useMemo(() => {
    if (!deviceId || !deviceList?.length) {
      return null
    }
    return deviceList.find((item) => item.id === deviceId)
  }, [deviceList, deviceId])

  const deviceOptions = useMemo(() => {
    return deviceList.map((item) => ({
      label: item.deviceName,
      value: item.id,
    }))
  }, [deviceList])

  useEffect(() => {
    if (id) {
      form.setFieldsValue({
        deviceId: +id,
      })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id])

  const {
    Device: { useDeviceDataApi },
  } = useApi('Buildings')
  const {
    exportDeviceData,
    getDevTableHeader,
    devHeaderLoading,
    columns,
    getDeviceData,
    deviceData,
    deviceDataTotal,
    devDataLoading,
    getProductProperty,
    productProperty,
  } = useDeviceDataApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    if (deviceOptions.length) {
      getQueryParams()
    }
  }, [deviceOptions.length])

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  const onReset = () => {
    form.resetFields()
    if (id) {
      form.setFieldsValue({
        deviceId: +id,
      })
    }
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  const onExport = () => {
    exportDeviceData.run({
      ...queryParams,
    })
  }

  useEffect(() => {
    if (curDevice?.typeCode) {
      getDevTableHeader({ deviceType: curDevice.typeCode, productCode: curDevice.productCode })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [curDevice?.typeCode, curDevice?.productCode])

  useEffect(() => {
    if (!queryParams.deviceId) {
      return
    }
    getDeviceData({
      pageNum: activeKey === 'table' ? page.pageNum : 1,
      pageSize: activeKey === 'table' ? page.pageSize : 10000,
      ...queryParams,
    })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, queryParams, activeKey])

  useEffect(() => {
    if (curDevice?.productCode) {
      getProductProperty({ productCode: curDevice.productCode })
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [curDevice?.productCode])

  const property = Form.useWatch('property', form)

  const unit = useMemo(() => {
    const curKey = property?.[0]
    return productProperty?.find((item) => item.key === curKey)?.unit
  }, [productProperty, property])

  const legend = useMemo(() => {
    return property?.map((item) => ({
      title: productProperty?.find((p) => p.key === item)?.title,
      key: item,
    }))
  }, [productProperty, property])

  const propertyOptions = useMemo(() => {
    return productProperty
      ?.filter((item) => !item.keyValue)
      .map((item) => ({
        label: item.title,
        value: item.key,
        unit: item.unit,
        disabled: !!unit && item.unit !== unit,
      }))
  }, [productProperty, unit])

  const navigate = useNavigate()

  const chartData = useMemo(() => {
    return deviceData.reverse()
  }, [deviceData])

  return (
    <Main
      title="历史数据"
      subTitle={
        <Space style={{ marginLeft: 20 }}>
          <span>
            所属产品：<strong>{curDevice?.productName ?? '--'}</strong>
          </span>
          <Divider type="vertical" />
          <span>
            设备名称：<strong>{curDevice?.deviceName ?? '--'}</strong>
          </span>
          <Divider type="vertical" />
          <span>
            设备编码：<strong>{curDevice?.deviceCode ?? '--'}</strong>
          </span>
        </Space>
      }
      onBack={() => {
        navigate(
          location.pathname.replace(`/${id}`, '') +
            '?categoryId=' +
            query.categoryId +
            '&subCategoryId=' +
            query.subCategoryId +
            '&productId=' +
            query.productId,
          { state: { options: history.state.usr?.options } },
        )
      }}
      extra={
        <FuncButton
          code={['export']}
          admin={true}
          render={{
            export: (
              <Button
                type="primary"
                icon="export"
                onClick={onExport}
                loading={exportDeviceData.loading}
              >
                导出
              </Button>
            ),
          }}
        />
      }
    >
      <Tabs
        activeKey={activeKey}
        onChange={(key) => setActiveKey(key)}
        // type="card"
        items={[
          {
            key: 'table',
            label: (
              <span>
                <Icon size={16} name="table" style={{ marginRight: 4 }} />
                表格
              </span>
            ),
            children: null,
          },
          {
            key: 'chart',
            label: (
              <span>
                <Icon size={16} name="chart" style={{ marginRight: 4 }} />
                图表
              </span>
            ),
            children: null,
          },
        ]}
      />
      <NewTitle>
        <Form layout="inline" form={form}>
          <Form.Item name="deviceId">
            <Select options={deviceOptions} style={{ width: 220 }} placeholder="选择设备" />
          </Form.Item>
          {activeKey === 'chart' && (
            <Form.Item name="property">
              <Select
                options={propertyOptions}
                style={{ width: 260 }}
                mode="multiple"
                maxTagCount={1}
                placeholder="选择属性"
              />
            </Form.Item>
          )}
          <Form.Item
            name="time"
            // initialValue={[
            //   dayjs(dayjs().format('YYYY-MM-DD') + ' 00:00:00'),
            //   dayjs(dayjs().format('YYYY-MM-DD') + ' 23:59:59'),
            // ]}
          >
            <DatePicker.RangePicker
              disabledDate={(current) => {
                const threeYearsAgo = dayjs().subtract(3, 'year')
                const today = dayjs().endOf('day')
                return (
                  current &&
                  (current.isBefore(threeYearsAgo.startOf('day')) || current.isAfter(today))
                )
              }}
            />
          </Form.Item>
        </Form>
        <ButtonSeries>
          <Button type="primary" onClick={onSearch}>
            搜索
          </Button>
          <Button onClick={onReset}>重置</Button>
        </ButtonSeries>
      </NewTitle>
      {activeKey === 'table' && (
        <>
          {columns ? (
            <Table
              order
              rowKey="id"
              bordered={true}
              columns={columns}
              dataSource={deviceData}
              total={deviceDataTotal}
              current={page.pageNum}
              pageSize={page.pageSize}
              onPageChange={setPage}
              loading={devDataLoading}
            />
          ) : (
            <Empty />
          )}
          <Loading show={devHeaderLoading || (!columns && devDataLoading)} />
        </>
      )}
      {activeKey === 'chart' && <Chart unit={unit} dataSource={chartData} legend={legend} />}
    </Main>
  )
}
export default HistoryData
