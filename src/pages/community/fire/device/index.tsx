/*
 * @Author: linqibin
 * @Date: 2022-12-20 08:49:58
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-01 16:00:11
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NewTitle, FuncButton, Form, Table, Button } from '@/components'
import { useApi, useColumn } from '@/hooks'
import DeviceStatis from './statis'
import FilterForm from './filter'
import { useCallback, useEffect, useReducer, useState } from 'react'
import { _columns, initDetailData } from './const'
import DeviceDetail from './detail'
import Warning from './warning'
import type { WarningParams, FireDeviceType } from '@/api/community/fire/device'
import Main from '@/layouts/main'

const FireDevice: React.FC = () => {
  const { useFireDeviceApi } = useApi('FireDevice')
  const {
    deviceStatis,
    getFireDeviceStatis,
    statisLoading,
    deviceList,
    fetchFireDeviceList,
    loading,
    total,
    dispatchExportDeviceList,
    exportLoading,
  } = useFireDeviceApi()

  const [filterForm] = Form.useForm()

  const [filters, updateFilters] = useReducer(() => {
    const value = filterForm.getFieldsValue()
    return value
  }, {})
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [showDetail, setShowDetail] = useState(false)
  const [detailData, setDetailData] = useState<
    {
      label: string
      value: string | number
    }[]
  >(initDetailData)

  const [showWarning, setShowWarning] = useState(false)
  const [warningParams, setWarningParams] = useState<WarningParams>()

  const onSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  useEffect(() => {
    if (!filters.projectId) {
      return
    }
    getFireDeviceStatis({
      projectId: filters.projectId,
    })
  }, [filters.projectId, getFireDeviceStatis])

  const onDetail = useCallback((record: FireDeviceType) => {
    setShowDetail(true)
    setDetailData([
      {
        label: '项目名称',
        value: record.projectName,
      },
      {
        label: '设备名称',
        value: record.deviceName,
      },
      {
        label: '设备状态',
        value: +record.devStatus,
      },
      {
        label: '设备编号',
        value: record.deviceCode,
      },
      {
        label: '设备类型',
        value: record.devTypeName,
      },
      {
        label: '系统名称',
        value: record.systemName,
      },
      {
        label: '系统类型',
        value: record.systemTypeName,
      },
      {
        label: '更新时间',
        value: record.updateTime,
      },
      {
        label: '创建时间',
        value: record.createTime,
      },
      {
        label: '创建人',
        value: record.createUserName,
      },
      {
        label: '经纬度',
        value:
          record.longitude && record.latitude ? record.longitude + ',' + record.latitude : '--',
      },
      {
        label: '楼层',
        value: record.drawingName,
      },
      {
        label: '设备安装地址',
        value: record.location,
      },
    ])
  }, [])

  const onWarning = useCallback((record: FireDeviceType) => {
    setShowWarning(true)
    setWarningParams({
      deviceName: record.deviceName,
      deviceId: record.deviceId,
      projectId: record.projectId,
      supplierId: record.supplierId,
    })
  }, [])

  const handleAction = useCallback(
    (type: string, record: FireDeviceType) => {
      switch (type) {
        case 'detail':
          onDetail(record)
          break
        case 'warning':
          onWarning(record)
          break

        default:
          break
      }
    },
    [onDetail, onWarning],
  )

  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'warning'],
    onClick: handleAction,
    fixed: 'right',
  })

  useEffect(() => {
    if (!filters.projectId) {
      return
    }
    fetchFireDeviceList({
      ...page,
      ...filters,
    })
  }, [fetchFireDeviceList, filters, page])

  const handleExport = useCallback(() => {
    if (!filters.projectId) {
      return
    }
    dispatchExportDeviceList(filters)
  }, [dispatchExportDeviceList, filters])

  return (
    <Main>
      {/* <SubTitle style={{ marginTop: 25 }}>设备列表</SubTitle> */}
      <DeviceStatis data={deviceStatis} loading={statisLoading} />
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" icon="export" loading={exportLoading} onClick={handleExport}>
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} onReset={onSearch} />
      </NewTitle>
      <Table
        rowKey="deviceId"
        columns={columns}
        dataSource={deviceList}
        total={total}
        onPageChange={setPage}
        current={page.pageNum}
        pageSize={page.pageSize}
        loading={loading}
      />
      <DeviceDetail visible={showDetail} data={detailData} onClose={() => setShowDetail(false)} />
      <Warning visible={showWarning} onClose={() => setShowWarning(false)} params={warningParams} />
    </Main>
  )
}
export default FireDevice
