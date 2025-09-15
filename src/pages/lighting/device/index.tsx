/*
 * @Author: linqibin
 * @Date: 2023-05-16 18:37:52
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 10:45:47
 * @Description: 照明设备状态监测
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Title, StatisCardNew, NewTitle, Button, Table, Form } from '@/components'
import { useApi, useColumn, useFilters } from '@/hooks'
import SearchForm from './search'
import { DeviceStatusOpt, _columns } from './const'
import { useEffect, useReducer, useState } from 'react'
import { ControlLight, ControlMeter, ControlGateway } from './control'
import { DevStatusSpan } from './status'
import { ElectricityHistory } from './history'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'
// import { history } from 'umi'

const LightingDeviceMonitor: React.FC = () => {
  const {
    LightingDevice: { useLightingDeviceApi },
  } = useApi('Lighting')
  const {
    fetchLightingDevicePages,
    lightingDevicePages,
    total,
    loading,
    statLoading,
    statistics,
    fetchLightingDeviceStatistics,
  } = useLightingDeviceApi()

  const navigate = useNavigate()

  const [deviceStatus, setDeviceStatus] = useState(-1)
  // const [runningStatus, setRunningStatus] = useState(-1)

  const [searchForm] = Form.useForm()
  //   查询参数
  const [filters, updateFilters] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})
  // 分页参数
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  // 条件搜索
  const onSearch = () => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  useEffect(() => {
    fetchLightingDevicePages({
      ...page,
      ...filters,
      status: deviceStatus === -1 ? undefined : deviceStatus,
      // switchStatus: runningStatus === -1 ? undefined : runningStatus,
    })
  }, [deviceStatus, fetchLightingDevicePages, filters, page])

  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'status',
        title: '设备状态',
        filters: DeviceStatusOpt,
        filterVal: deviceStatus,
        onFilter: setDeviceStatus,
        render: (status: string) => <DevStatusSpan status={status} />,
      },
      // {
      //   key: 'switchStatus',
      //   title: '运行状态',
      //   filters: SwitchStatusOpt,
      //   filterVal: runningStatus,
      //   onFilter: setRunningStatus,
      //   render: (status: number) => <SwitchStatusSpan status={status} />,
      // },
      // {
      //   key: 7,
      //   title: '灯具亮度',
      //   render: () => <Slider />,
      // },
    ],
  })

  const [showLight, setShowLight] = useState(false)
  const [showMeter, setShowMeter] = useState(false)
  const [showGateway, setShowGateway] = useState(false)
  const [curStatus, setCurStatus] = useState<string>()
  const [curSwitchStatus, setCurSwitchStatus] = useState<number>(0)
  const [deviceId, setDeviceId] = useState<number>()
  const [serialNumber, setSerialNumber] = useState<string>()

  // 控制设备
  const onControl = (record: typeof lightingDevicePages[0]) => {
    setCurStatus(record.status)
    setCurSwitchStatus(record.switchStatus)
    setDeviceId(record.deviceId)
    setSerialNumber(record.serialNumber)
    switch (record.categoryKey) {
      case 'LED':
        setShowLight(true)
        break
      case 'MC':
        setShowMeter(true)
        break
      case 'FCC':
        setShowGateway(true)
        break
      default:
        break
    }
  }

  const onAction = (type: string, record: typeof lightingDevicePages[0]) => {
    if (type === 'control') {
      onControl(record)
    }
  }

  const [columns] = useColumn({
    _columns: filterColumn,
    actions: ['control'],
    fixed: 'right',
    width: 120,
    onClick: onAction,
  })

  const onSuccess = () => {
    updateFilters()
  }

  // 电表历史记录
  const [showElecHistory, setShowElecHistory] = useState(false)

  // 点击查看电表历史记录
  const onElecHistory = (id?: number) => {
    setShowMeter(false)
    setDeviceId(id)
    setShowElecHistory(true)
  }

  useEffect(() => {
    fetchLightingDeviceStatistics()
  }, [fetchLightingDeviceStatistics])

  return (
    <Main>
      <Title supplement={['设备状态监测']} />
      <StatisCardNew data={statistics} loading={statLoading}/>
      <NewTitle
        renderOperate={
          <Button type="primary" onClick={() => navigate('/lighting/system-monitor')}>
            系统监测
          </Button>
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="deviceId"
        columns={columns}
        dataSource={lightingDevicePages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <ControlLight
        visible={showLight}
        onCancel={() => setShowLight(false)}
        status={curStatus}
        deviceId={deviceId}
        switchStatus={curSwitchStatus}
        serialNumber={serialNumber}
        onSuccess={onSuccess}
      />
      <ControlMeter
        visible={showMeter}
        onCancel={() => setShowMeter(false)}
        status={curStatus}
        deviceId={deviceId}
        serialNumber={serialNumber}
        onHistory={onElecHistory}
      />
      <ControlGateway
        visible={showGateway}
        onCancel={() => setShowGateway(false)}
        status={curStatus}
        deviceId={deviceId}
        switchStatus={curSwitchStatus}
        serialNumber={serialNumber}
        onSuccess={onSuccess}
      />
      <ElectricityHistory
        visible={showElecHistory}
        onCancel={() => setShowElecHistory(false)}
        deviceId={deviceId}
      />
    </Main>
  )
}
export default LightingDeviceMonitor
