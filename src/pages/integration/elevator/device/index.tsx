/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:26:00
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-03 14:58:21
 * @Description: 集成系统-电梯管理-电梯设备
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { NewTitle, FuncButton, Table, DataPanel, Modal, Form, Button } from '@/components'
import FilterForm from './filter'
import { detailData, _columns } from './const'
import { useApi, useColumn, useTable } from '@/hooks'
import { Alarm } from './alarm'
import { useCallback, useEffect, useMemo, useState } from 'react'
import Main from '@/layouts/main'
import type { ColumnsType } from 'antd/es/table'

const ElevatorDevice: React.FC<{ subCategoryId?: string; columns?: ColumnsType<any> }> = (
  props,
) => {
  const {
    Elevator: { useFetchStatisticApi, useFetchDeviceListApi, useExportDeviceExcelApi },
  } = useApi('Integration')
  const { statistic, fetchStatistic, loading: statLoading } = useFetchStatisticApi()
  const { exportDeviceExcel, loading: exportLoading } = useExportDeviceExcelApi()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const { deviceList, total, fetchDeviceList, loading } = useFetchDeviceListApi()

  //产品数据面板
  const categoryId = 'smart_building_control'
  const subCategoryId = useMemo(() => {
    return props.subCategoryId ?? 'elevator_equipment'
  }, [props.subCategoryId])

  // const { useFetchProductSubCategoryOptionsApi } = useApi('Common')
  // const { subCategoryOptions, fetchProductSubCategoryOptions } =
  //   useFetchProductSubCategoryOptionsApi()

  // useEffect(() => {
  //   fetchProductSubCategoryOptions({ productCategoryId: categoryId })
  // }, [categoryId, fetchProductSubCategoryOptions])

  // const updataStatic = useCallback(
  //   (values) => {
  //     setSubCategoryId(values)

  //   },
  //   [fetchStatistic],
  // )

  const getStaticData = useCallback(() => {
    fetchStatistic({
      categoryId: categoryId,
      subCategoryId,
    })
  }, [fetchStatistic, subCategoryId])

  useEffect(() => {
    getStaticData()
  }, [getStaticData])

  const dataList = useMemo(() => {
    return [
      {
        label: '设备总数',
        value: statistic?.total,
      },
      {
        label: '在线总数',
        value: statistic?.onLine,
      },
      {
        label: '离线总数',
        value: statistic?.offLine,
      },
      {
        label: '告警设备总数',
        value: statistic?.alarmCount,
      },
    ]
  }, [statistic])

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)
  const [alarmVisible, setAlarmVisible] = useState(false)
  const [detailVisible, setDetailVisible] = useState(false)
  const [form] = Form.useForm()

  useEffect(() => {
    fetchDeviceList({ ...page, ...filters, categoryId: categoryId, subCategoryId })
  }, [fetchDeviceList, filters, page, subCategoryId])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  const [deviceId, setDeviceId] = useState()
  const [deviceData, setDeviceData] = useState<any>([])

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'alarm') {
        setDeviceId(record.id)
        setAlarmVisible(true)
        setDeviceData([
          {
            label: '项目名称',
            value: record?.projectName,
          },
          {
            label: '设备名称',
            value: record?.deviceName,
          },
          {
            label: '设备位置',
            value: record?.position,
          },
        ])
        return
      }
      if (type === 'detail') {
        form.setFieldsValue(record)
        setDetailVisible(true)
        return
      }
    },
    [form],
  )
  const [columns] = useColumn({
    _columns: props.columns ?? _columns,
    actions: ['detail', 'alarm'],
    fixed: 'right',
    onClick: handleAction,
  })

  const onAlarmClose = useCallback(() => {
    setAlarmVisible(false)
    setDeviceData(undefined)
  }, [])

  const onCancel = useCallback(() => {
    setDetailVisible(false)
  }, [])

  // 导出
  const handleExport = useCallback(() => {
    exportDeviceExcel({ ...filters, categoryId: categoryId, subCategoryId })
  }, [exportDeviceExcel, filters, subCategoryId])

  const onUpdate = useCallback(() => {
    getStaticData()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [getStaticData, setPage])

  return (
    <Main>
      <DataPanel
        data={dataList}
        showSelect={false}
        immediately={false}
        updata={onUpdate}
        loading={statLoading}
      />
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" icon="export" onClick={handleExport} loading={exportLoading}>
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} projectOptions={projectOptions} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={deviceList}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <Alarm
        visible={alarmVisible}
        onClose={onAlarmClose}
        deviceId={deviceId}
        deviceData={deviceData}
      />

      <Modal
        open={detailVisible}
        title="详情"
        width={460}
        onCancel={onCancel}
        footer={[
          <Button key="back" onClick={onCancel}>
            关闭
          </Button>,
        ]}
      >
        <Form
          form={form}
          data={detailData}
          layout={{
            labelCol: { span: 7 },
            wrapperCol: { span: 17 },
          }}
        />
      </Modal>
    </Main>
  )
}
export default ElevatorDevice
