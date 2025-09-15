/*
 * @Author: liuyue
 * @Date:  2023-02-14 14:23:39
 * @LastEditors: linqibin
 * @LastEditTime: 2025-06-03 15:39:34
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Layout from './layout'
import { useColumnConfig } from './const'
import styles from './index.module.less'
import { Button, DataPanel, FuncButton, NewTitle, SelectWithCache, Table } from '@/components'
import { useApi, useTable } from '@/hooks'
import { Checkbox, Form, Row, message } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
// import type { IRouteComponentProps } from 'umi'
// import { history } from 'umi'
import FilterForm from './filter'
import Control from './control'
import { useNavigate, useParams } from 'react-router-dom'
import { SUB_TO_CATEGORY_MAP } from '../const'

const AIR_CONTROL_TYPE_CODES = new Set([
  'air_air_conditioning',
  'air_combination_conditioning',
  'air_hoisting_conditioning',
])

const AIR_BATCH_TYPE_CODES = new Set([
  'air_exchanger',
  'air_exhaust_fan',
  'air_fan',
  'air_fan_coil',
  'air_fresh_air_unit',
  'air_handling_equipme',
  'air_wind_curtain_machine',
  'heat_ecovery_equipm',
  'air_wind_curtain_machine',
  'heat_ecovery_equipm',
])

const DeviceList: React.FC<{ subCategoryId?: string }> = (props) => {
  const params = useParams<{ subCategoryId: string }>()
  const navigate = useNavigate()

  const [projectId, setProjectId] = useState()

  const subCategoryId = useMemo(() => {
    return props.subCategoryId ?? params?.subCategoryId
  }, [params, props])

  const categoryId = useMemo(() => {
    return SUB_TO_CATEGORY_MAP.get(subCategoryId as string)
  }, [subCategoryId])

  const {
    Device: { useDeviceApi, useCtrlAirConditionalApi },
  } = useApi('Buildings')
  const {
    total,
    deviceList,
    loading,
    allKeys,
    productOp,
    deviceStatistic,
    statLoading,
    fetchDeviceList,
    fetchProductOp,
    fetchDeviceStatistic,
    ctrlWaterIrrigation,
    // dispatchDevSwitchCtrl,
  } = useDeviceApi()

  const { onOffControlAirConditionalTerminal } = useCtrlAirConditionalApi()

  //const { useDeviceManageApi } = useApi('DeviceManage')
  //const { deviceInfo } = useDeviceManageApi()

  //项目
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  //产品
  useEffect(() => {
    fetchProductOp({ categoryId, subCategoryId, status: 1 })
  }, [categoryId, fetchProductOp, subCategoryId])

  const [typeCode, setTypeCode] = useState<string>()

  const getStaticData = useCallback(() => {
    if (!projectId) {
      return
    }
    fetchDeviceStatistic({
      categoryId,
      subCategoryId,
      projectId,
      typeCode: !typeCode ? undefined : typeCode,
    })
  }, [categoryId, fetchDeviceStatistic, projectId, subCategoryId, typeCode])

  //统计面板
  useEffect(() => {
    getStaticData()
  }, [getStaticData])

  //列表
  const [filterForm] = Form.useForm()
  const { pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const [deviceStatus, setDeviceStatus] = useState(-1)
  const [runStatus, setRunStatus] = useState(-1)

  const onDeviceStatusFilter = (v: any) => {
    setDeviceStatus(v)
  }
  const onRunStatusFilter = (v: any) => {
    setRunStatus(v)
  }

  const onReset = () => {
    setDeviceStatus(-1)
    setRunStatus(-1)
    updateFilters()
    setPage({ pageNum: 1 })
  }

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchDeviceList({
      categoryId,
      subCategoryId,
      projectId,
      ...filters,
      pageNum,
      pageSize,
      runStatus: runStatus === -1 ? undefined : runStatus,
      deviceStatus: deviceStatus === -1 ? undefined : deviceStatus,
      typeCode: !typeCode ? undefined : typeCode,
    })
  }, [
    categoryId,
    deviceStatus,
    fetchDeviceList,
    fetchDeviceStatistic,
    fetchProductOp,
    filters,
    pageNum,
    pageSize,
    projectId,
    runStatus,
    subCategoryId,
    typeCode,
  ])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [setPage, updateFilters])

  // 编辑
  // const [showDrawer, setShowDrawer] = useState(false)
  // const [id, setId] = useState<number>()
  // const [isEdit, setIsEdit] = useState(false)
  // const [editForm] = Form.useForm()
  // const [deviceName, setDeviceName] = useState<string>()
  // const [deviceStatus, setDeviceStatus] = useState<number>()

  // const handleEdit = useCallback(
  //   (record) => {
  //     setShowDrawer(true)
  //     setId(record.id)
  //     setDeviceName(record.deviceName)
  //     setDeviceStatus(record.deviceStatus)
  //     editForm.setFieldsValue(record)
  //   },
  //   [editForm],
  // )

  const [showCtrl, setShowCtrl] = useState(false)
  const [deviceName, setDeviceName] = useState<string>('')
  const [deviceType, setDeviceType] = useState<string>()
  const [deviceId, setDeviceId] = useState<string>()
  const [productCode, setProductCode] = useState<string>()

  const handleAction = useCallback(
    (type, record) => {
      // if (type === 'edit') {
      //   //handleEdit(record)
      //   return
      // }
      // if (type === 'delete') {
      //   console.log(record)
      //   return
      // }
      if (type === 'detail') {
        console.log(record)
        navigate(
          location.pathname +
            '/' +
            record.id +
            '?deviceCode=' +
            record.deviceCode +
            '&deviceType=' +
            record.typeCode +
            '&productCode=' +
            record.productCode +
            '&projectId=' +
            record.projectId +
            '&deviceId=' +
            record.deviceId,
        )
      } else if (type === 'control') {
        setShowCtrl(true)
        setDeviceName(record.deviceName)
        setDeviceType(record.typeCode)
        setDeviceId(record.deviceId)
        setProductCode(record.productCode)
      }
    },
    [navigate],
  )

  const onSwitch = useCallback(
    (v: boolean, record: any) => {
      ctrlWaterIrrigation(
        {
          deviceId: record.id,
          status: v ? 1 : 0,
        },
        () => {
          setPage((p) => ({ ...p }))
        },
      )
    },
    [ctrlWaterIrrigation, setPage],
  )

  // const onSwitch = useCallback(
  //   (status: number, record: any) => {
  //     dispatchDevSwitchCtrl(
  //       {
  //         runStatus: status,
  //         id: record.id,
  //       },
  //       updateFilters,
  //     )
  //   },
  //   [dispatchDevSwitchCtrl, updateFilters],
  // )

  // const SwitchCtrler = useMemo(() => {
  //   // if (subCategoryId === 'air_conditioner') {
  //   //   return [
  //   //     {
  //   //       key: 'runStatus',
  //   //       title: '启停控制',
  //   //       render: (value: any, record: any) => (
  //   //         <Switch
  //   //           className="action-switch"
  //   //           checkedChildren="开"
  //   //           unCheckedChildren="关"
  //   //           checked={!!value}
  //   //           onChange={(v) => {
  //   //             onSwitch(+v, record)
  //   //           }}
  //   //         />
  //   //       ),
  //   //     },
  //   //   ]
  //   // }
  //   return []
  // }, [])

  // const [columns] = useColumn({
  //   _columns: [..._columns, ...SwitchCtrler],
  //   //actions: ['edit', 'delete'],
  //   actions: [],
  //   fixed: 'right',
  //   onClick: handleAction,
  //   width: 100,
  // })

  const [columns] = useColumnConfig({
    onActions: handleAction,
    onDeviceStatusFilter,
    onRunStatusFilter,
    deviceStatus,
    runStatus,
    onSwitch,
    // SwitchCtrler,
    hasSwitch: subCategoryId === 'water_intelligent_irrigation',
    hasCtrl: subCategoryId === 'air_conditioner' && AIR_CONTROL_TYPE_CODES.has(typeCode as string),
  })

  //关联设备
  // const [addShow, setAddShow] = useState(false)
  // const handleAdd = () => {
  //   setAddShow(true)
  // }
  // const onAddCancel = useCallback(() => {
  //   setAddShow(false)
  // }, [])

  // const onAddOk = useCallback(() => {
  //   setAddShow(false)
  // }, [])

  // // 新增编辑表单提交
  // const onFinish = useCallback((values) => {
  //   console.log(values)
  // }, [])

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])

  const [indeterminate, setIndeterminate] = useState(false)
  const [checkAll, setCheckAll] = useState(false)

  const onCheckAllChange = useCallback(
    ({ target }) => {
      const { checked } = target
      if (checked) {
        setSelectedKeys(allKeys)
      } else {
        setSelectedKeys([])
      }
    },
    [allKeys],
  )

  useEffect(() => {
    if (allKeys.length > 0) {
      setIndeterminate(!!selectedKeys.length && selectedKeys.length < allKeys.length)
      setCheckAll(selectedKeys.length === allKeys.length)
    } else {
      setIndeterminate(false)
      setCheckAll(false)
    }
  }, [allKeys.length, selectedKeys.length])

  const [batchStatus, setBatchStatus] = useState<number>()

  const onBatchSwitch = (status: number) => {
    console.log(status)
    if (!selectedKeys.length) {
      message.info('请勾选设备')
      return
    }
    setBatchStatus(status)
    onOffControlAirConditionalTerminal.run(
      {
        deviceIdList: selectedKeys as string[],
        runStatus: status,
      },
      updateFilters,
    )
  }

  const onUpdate = useCallback(() => {
    getStaticData()
    onSearch()
  }, [getStaticData, onSearch])

  useEffect(() => {
    console.log(typeCode)
  }, [typeCode])

  const onChangeTypeCode = useCallback((v: string) => {
    setTypeCode(v)
    setSelectedKeys([])
  }, [])

  return (
    <Layout typeCode={typeCode} onChangeTypeCode={onChangeTypeCode}>
      <Row style={{ paddingTop: 26 }}>
        <SelectWithCache
          options={projectOptions}
          placeholder="请选择项目"
          style={{ width: 240 }}
          value={projectId}
          cacheKey="selectedCache_building_project"
          onChange={(v) => {
            setProjectId(v)
          }}
          initValue={true}
        />
      </Row>
      {/* <div className={styles.static}>
        {deviceStatistic?.map((item: any) => {
          return (
            <div className={styles.item} key={item.label}>
              <div className={styles.value}>{item.value}</div>
              <div className={styles.label}>{item.label}</div>
            </div>
          )
        })}
      </div> */}
      <DataPanel
        data={deviceStatistic}
        showSelect={false}
        immediately={false}
        updata={onUpdate}
        loading={statLoading}
      />
      <NewTitle
        renderOperate={
          <FuncButton
            code={
              subCategoryId === 'air_conditioner' &&
              !!typeCode &&
              AIR_BATCH_TYPE_CODES.has(typeCode)
                ? ['batchSwitch']
                : []
            }
            render={{
              batchSwitch: (
                <Button.Group>
                  <Button
                    type="primary"
                    onClick={() => onBatchSwitch(1)}
                    loading={batchStatus === 1 && onOffControlAirConditionalTerminal.loading}
                    disabled={!deviceList.length}
                  >
                    一键开启
                  </Button>
                  <Button
                    onClick={() => onBatchSwitch(0)}
                    loading={batchStatus === 0 && onOffControlAirConditionalTerminal.loading}
                    disabled={!deviceList.length}
                  >
                    一键停止
                  </Button>
                </Button.Group>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} productOp={productOp} onReset={onReset} />
      </NewTitle>
      {subCategoryId === 'air_conditioner' && !!typeCode && AIR_BATCH_TYPE_CODES.has(typeCode) ? (
        <div className={styles.table_check_box_container}>
          <Checkbox
            indeterminate={indeterminate}
            checked={checkAll}
            onChange={onCheckAllChange}
            className={styles.check_all_with_table}
            disabled={!allKeys.length}
          />
          <Table
            columns={columns}
            dataSource={deviceList}
            rowKey="deviceId"
            current={pageNum}
            pageSize={pageSize}
            onPageChange={setPage}
            total={total}
            loading={loading}
            rowSelection={{
              hideSelectAll: true,
              selectedRowKeys: selectedKeys,
              onSelect: (row, checked) => {
                if (checked) {
                  setSelectedKeys((pre) => [...pre, row.deviceId])
                } else {
                  setSelectedKeys((pre) => pre.filter((k) => k !== row.deviceId))
                }
              },
            }}
          />
          {total > 0 && (
            <div className={styles.selected_count}>
              已选 <span className={styles.selected_count_num}>{selectedKeys.length}</span> 条
            </div>
          )}
        </div>
      ) : (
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
      )}

      {/* <BindModal visible={addShow} onCancel={onAddCancel} onOk={onAddOk} /> */}

      {/* <DetailForm
          form={editForm}
          isEdit={isEdit}
          setIsEdit={setIsEdit}
          visible={showDrawer}
          onClose={() => {
            setShowDrawer(false)
          }}
          onFinish={onFinish}
          id={id}
          deviceName={deviceName}
          deviceInfo={deviceInfo}
          status={deviceStatus}
        /> */}
      <Control
        title={deviceName}
        deviceType={deviceType}
        deviceId={deviceId}
        productCode={productCode}
        visible={showCtrl}
        onCancel={() => setShowCtrl(false)}
      />
    </Layout>
  )
}
export default DeviceList
