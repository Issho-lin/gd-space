/*
 * @Author: linqibin
 * @Date: 2022-01-04 18:57:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-10-31 10:18:18
 * @Description: 开放平台-设备管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { Form, Query, FuncButton, Button, Table, NewTitle, StatisCardNew } from '@/components'
import { Cascader, Col, Row, Select } from 'antd'
import Main from '@/layouts/main'
import { METER_READING_METHOD_OPTIONS, useColumns } from './const'
import { AddForm, DetailForm } from './form'
import { useApi, useColumn, useResize } from '@/hooks'
// import { history } from 'umi'
// import styles from './index.less'
import { withAMap, withImport } from '@/hoc'
import { useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
const Import = withImport(<Button type="primary">导入</Button>)
const DeviceManage: React.FC = () => {
  const { t } = useTranslation('open')
  const navigate = useNavigate()
  const [size] = useResize()
  const { useDeviceManageApi } = useApi('DeviceManage')
  const {
    useFetchProductOptionsApi,
    useFetchProjectOptionsApi,
    useFetchProductSubCategoryOptionsApi,
    useFetchProductCategoryOptionsApi,
  } = useApi('Common')
  const {
    fetchDeviceStatistic,
    deviceStatis,
    total,
    deviceList,
    fetchDeviceList,
    dispatchAddOrUpdateDevice,
    dispatchDeleteDevice,
    deviceInfo,
    fetchDeviceInfo,
    downloadDeviceTemplate,
    importDevice,
    loading,
    confirmLoading,
  } = useDeviceManageApi()
  const { fetchProductOptions, productOptions } = useFetchProductOptionsApi()
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  const { fetchProductCategoryOptions, categoryOptions } = useFetchProductCategoryOptionsApi()
  const { fetchProductSubCategoryOptions } = useFetchProductSubCategoryOptionsApi()
  const { useGatewayDeviceList } = useApi('Gateway')
  const { getGateWayDeviceList, gatewayDeviceList } = useGatewayDeviceList()
  const [filterForm] = Form.useForm()
  const [addForm] = Form.useForm()
  const [editForm] = Form.useForm()
  const [importProjectId, setImportProjectId] = useState()
  const [importProductId, setImportProductId] = useState()
  const [importParentDid, setImportParentDid] = useState()
  const [importProjectCode, setImportProjectCode] = useState()
  const [importProductKey, setImportProductKey] = useState()
  const [showModal, setShowModal] = useState(false)
  const [showDrawer, setShowDrawer] = useState(false)
  const [id, setId] = useState<number>()
  const [isEdit, setIsEdit] = useState(false)
  const [deviceName, setDeviceName] = useState<string>()
  const [deviceStatus, setDeviceStatus] = useState<number>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [filters, updateFilters] = useReducer(() => {
    const params = filterForm.getFieldsValue()
    return {
      ...params,
      categoryId: params.productId?.[0],
      subCategoryId: params.productId?.[1],
      productId: params.productId?.[2],
    }
  }, {})
  const [status, setStatus] = useState<number>()

  // 获取列表
  const fetchList = useCallback(async () => {
    return await fetchDeviceList({
      ...page,
      ...filters,
      deviceStatus: status === -1 ? undefined : status,
    })
  }, [fetchDeviceList, filters, page, status])

  // 统计数据
  const statisData = useMemo(() => {
    return [
      {
        key: 1,
        label: t('$设备总数$'),
        value: deviceStatis.total,
      },
      {
        key: 2,
        label: t('$当前在线$'),
        value: deviceStatis.onLine,
      },
      {
        key: 3,
        label: t('$未激活$'),
        value: deviceStatis.notActive,
      },
      {
        key: 4,
        label: t('$离线设备$'),
        value: deviceStatis.offLine,
      },
    ]
  }, [deviceStatis, t])

  const [categoryId, setCategoryId] = useState<string>()
  // 编辑
  const handleEdit = useCallback(
    (record) => {
      setShowDrawer(true)
      setId(record.id)
      setCategoryId(record.categoryId)
      setDeviceName(record.deviceName)
      setDeviceStatus(record.deviceStatus)
      editForm.setFieldsValue({
        ...record,
        gnote: !record.longitude ? undefined : `${record.longitude},${record.latitude}`,
        categoryAndSubCategoryName: record.categoryName + '/' + record.subCategoryName,
        meterMethodName: METER_READING_METHOD_OPTIONS.find(
          (item) => item.value === record.meterMethod,
        )?.label,
      })
    },
    [editForm],
  )
  // 删除
  const handleDelete = useCallback(
    (record) => {
      dispatchDeleteDevice(
        {
          id: record.id,
        },
        () => {
          if (deviceList.length === 1 && page.pageNum > 1) {
            setPage((p) => ({
              ...p,
              pageNum: p.pageNum - 1,
            }))
          } else {
            updateFilters()
          }
          fetchDeviceStatistic()
        },
      )
    },
    [deviceList.length, dispatchDeleteDevice, fetchDeviceStatistic, page.pageNum],
  )
  // 复制
  const handleCopy = useCallback(
    (record: (typeof deviceList)[0]) => {
      console.log(record)
      setId(undefined)
      setShowModal(true)
      addForm.setFieldsValue({
        project: {
          value: record.projectId,
          label: record.projectName,
        },
        building: {
          value: record.buildingId,
          label: record.buildingName,
        },
        floor: {
          value: record.floorId,
          label: record.floorName,
        },
        productId: [record.categoryId, record.subCategoryId, record.productId],
        deviceId: record.deviceId,
        deviceName: record.deviceName,
        position: record.position,
        deviceMac: record.deviceMac,
        deviceIp: record.deviceIp,
        deviceSn: record.deviceSn,
        subnetMask: record.subnetMask,
        dnsServer: record.dnsServer,
        deviceCode: record.deviceCode,
        areaCode: record.areaCode,
        point3d: record.point3d,
        typeCode: record.typeCode,
        subCategoryId: record.subCategoryId,
        // @ts-ignore
        meterMethod: record.meterMethod,
      })
    },
    [addForm],
  )
  // 关联设备
  const handleBind = useCallback(
    (record: any) => {
      navigate(
        `${location.pathname}/bind/${record.deviceId}?deviceName=${record.deviceName}&deviceCode=${record.deviceCode}&categoryName=${record.categoryName}&areaName=${record.areaName}`,
      )
    },
    [navigate],
  )
  // 表格操作
  const handleTableAction = useCallback(
    (type, record) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
          break
        case 'debug':
          navigate(`${location.pathname}/${record.productId}?deviceId=${record.deviceId}`)
          break
        case 'delete':
          handleDelete(record)
          break
        case 'copy':
          handleCopy(record)
          break
        default:
          break
      }
    },
    [handleCopy, handleDelete, handleEdit, navigate],
  )

  //筛选状态
  const onFilter = useCallback((value) => {
    setStatus(value)
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])

  // 配置表格操作项
  const [columns] = useColumn({
    _columns: useColumns(onFilter, status),
    width: size < 1800 ? 110 : 85,
    actions: ['edit', 'debug', 'copy', 'delete', 'bind'],
    onClick: handleTableAction,
    fixed: 'right',
    renderCustom: {
      bind: (record) => <a onClick={() => handleBind(record)}>{t('$设备关系$')}</a>,
    },
  })
  // 条件查询
  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])
  // 新增编辑表单提交
  const onFinish = useCallback(
    (values) => {
      console.log(values)
      dispatchAddOrUpdateDevice(
        {
          ...values,
          productId: values.productId?.[2],
          id,
        },
        async () => {
          fetchDeviceStatistic()
          if (id) {
            setIsEdit(false)
            fetchDeviceInfo({
              id,
            })
            setDeviceName(values.deviceName)
          } else {
            setShowModal(false)
          }
          const res = await fetchList()
          if (!res) {
            return
          }
          const item = res.find((r) => r.id === id)
          if (item) {
            setDeviceStatus(item.deviceStatus)
          } else {
            setDeviceStatus(1)
          }
        },
      )
    },
    [dispatchAddOrUpdateDevice, fetchDeviceInfo, fetchDeviceStatistic, fetchList, id],
  )
  // 批量u搬到如
  useEffect(() => {
    fetchDeviceStatistic()
  }, [fetchDeviceStatistic])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  useEffect(() => {
    fetchProductOptions({
      status: 1,
    })
  }, [fetchProductOptions])
  useEffect(() => {
    if (importProductKey && importProjectCode) {
      getGateWayDeviceList({
        productKey: importProductKey,
        projectCode: importProjectCode,
      })
    }
  }, [getGateWayDeviceList, importProductKey, importProjectCode])
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])
  useEffect(() => {
    if (!id) {
      return
    }
    fetchDeviceInfo({
      id,
    })
  }, [fetchDeviceInfo, id])
  const onDownloadTemplate = () => {
    downloadDeviceTemplate()
  }
  const onImportDevice = (file: any, onSuccess?: VoidFunction) => {
    if (!importProjectId || !importProductId) {
      return
    }
    const project = projectOptions.find((item) => item.value === importProjectId)
    if (!project) {
      return
    }
    importDevice(
      {
        productId: importProductId,
        projectId: project.value,
        projectCode: project.code as string,
        projectName: project.label,
        file,
        parentDid: importParentDid,
      },
      onSuccess,
    )
  }
  const [options, setOptions] = useState<any[]>([])
  useEffect(() => {
    fetchProductCategoryOptions()
  }, [fetchProductCategoryOptions])
  useEffect(() => {
    setOptions(
      categoryOptions.map((item) => ({
        ...item,
        isLeaf: false,
        level: 1,
      })),
    )
  }, [categoryOptions])
  const loadData = useCallback(
    async (selectedOptions) => {
      const targetOption = selectedOptions[selectedOptions.length - 1]
      console.log(targetOption)
      targetOption.loading = true
      let res: any = []
      if (targetOption.level === 1) {
        const data = await fetchProductSubCategoryOptions({
          productCategoryId: targetOption.value,
        })
        res = data?.map((item) => ({
          ...item,
          isLeaf: false,
          level: 2,
        }))
      } else if (targetOption.level === 2) {
        res = await fetchProductOptions({
          subCategoryId: targetOption.value,
          status: 1,
        })
      }
      targetOption.loading = false
      if (res?.length) {
        targetOption.children = res
      } else {
        targetOption.isLeaf = true
        targetOption.disabled = true
      }
      setOptions((pre) => [...pre])
    },
    [fetchProductOptions, fetchProductSubCategoryOptions],
  )
  return (
    <Main>
      <StatisCardNew data={statisData} />
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add', 'import']}
            render={{
              add: (
                <Button
                  type="primary"
                  icon="add"
                  onClick={() => {
                    setShowModal(true)
                    setId(undefined)
                  }}
                >
                  {t('$新增$')}
                </Button>
              ),
              import: (
                <Import
                  icon="import"
                  disabled={!importProductId || !importProjectId}
                  onSuccess={() =>
                    setPage((p) => ({
                      ...p,
                      pageNum: 1,
                    }))
                  }
                  onDownload={onDownloadTemplate}
                  onImport={onImportDevice as any}
                >
                  <Row
                    style={{
                      width: '100%',
                      marginBottom: 10,
                    }}
                    gutter={10}
                  >
                    <Col span={8}>
                      <Select
                        value={importProjectId}
                        onChange={(v, opt: any) => {
                          setImportProjectId(v)
                          setImportProjectCode(opt.code)
                          setImportParentDid(undefined)
                        }}
                        placeholder={t('$请选择项目$')}
                        options={projectOptions}
                        style={{
                          width: '100%',
                        }}
                        showSearch
                        optionFilterProp="label"
                      />
                    </Col>
                    <Col span={8}>
                      <Select
                        value={importProductId}
                        onChange={(v, opt: any) => {
                          setImportProductId(v)
                          setImportProductKey(opt.code)
                          setImportParentDid(undefined)
                        }}
                        placeholder={t('$请选择产品$')}
                        options={productOptions}
                        style={{
                          width: '100%',
                        }}
                        showSearch
                        optionFilterProp="label"
                      />
                    </Col>
                    <Col span={8}>
                      <Select
                        value={importParentDid}
                        onChange={setImportParentDid}
                        placeholder={t('$请选择网关$')}
                        options={gatewayDeviceList}
                        allowClear
                        style={{
                          width: '100%',
                        }}
                        showSearch
                        optionFilterProp="label"
                      />
                    </Col>
                  </Row>
                </Import>
              ),
            }}
          />
        }
      >
        <Form form={filterForm} layoutMode="inline" width="unset">
          <Form.Item name="projectId">
            <Select
              style={{
                width: 160,
              }}
              placeholder={t('$请选择项目$')}
              allowClear
              options={projectOptions}
              showSearch
              optionFilterProp="label"
            />
          </Form.Item>
          <Form.Item name="productId">
            {/* <Select
              style={{ width: 160 }}
              placeholder="请选择产品"
              allowClear
              options={productOptions}
             /> */}
            <Cascader
              options={options}
              placeholder={t('$请选择所属产品$')}
              loadData={loadData}
              allowClear={true}
              style={{
                width: 240,
              }}
              changeOnSelect
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Query placeholder={t('$输入设备名称搜索$')} width={200} />
          </Form.Item>
          <Button type="primary" onClick={handleSearch} icon="search">
            {t('$查询$')}
          </Button>
        </Form>
      </NewTitle>
      <Table
        columns={columns}
        dataSource={deviceList}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        scrollX={1300}
        loading={loading}
      />
      <AddForm
        form={addForm}
        visible={showModal}
        onFinish={onFinish}
        projectOptions={projectOptions}
        onCancel={() => {
          setShowModal(false)
        }}
        onOk={() => {
          addForm.submit()
        }}
        confirmLoading={confirmLoading}
      />
      <DetailForm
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
        confirmLoading={confirmLoading}
        categoryId={categoryId}
      />
    </Main>
  )
}
export default withAMap(DeviceManage)
