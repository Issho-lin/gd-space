/*
 * @Author: linqibin
 * @Date: 2023-06-14 17:03:23
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 17:23:53
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, SelectWithCache, Table } from '@/components'
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import Tree from './tree'
import SearchForm from './search'
import { useApi, useColumn, useFilters } from '@/hooks'
import { useEffect, useMemo, useReducer, useState } from 'react'
// import { history } from 'umi'
import { _columns, AssetAuditStatusOpt, AssetAuditStatusMap } from './const'
import { withImport } from '@/hoc'
import QrCodeDownload from './qrcode'
import ChangeStatus from './changeStatus'
import { AuditStatusTd } from './status'
import StatisCard from './statistics'
import dayjs from 'dayjs'
import { useNavigate } from 'react-router-dom'

const Import = withImport(
  <Button type="primary" icon="import">
    导入
  </Button>,
)

const Ledger: React.FC = () => {
  const navigate = useNavigate()
  // 项目
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const [projectId, setProjectId] = useState()

  // 资产状态
  const {
    AssetStatus: { useAssetStatusList },
  } = useApi('Facility')
  const { fetchAssetStatusList, assetStatusList } = useAssetStatusList()

  useEffect(() => {
    fetchAssetStatusList()
  }, [fetchAssetStatusList])

  // 资产统计
  const {
    AssetOverview: { useAssetDeviceStatistics },
  } = useApi('Facility')
  const { fetchStatistics, statistics, loading: statLoading } = useAssetDeviceStatistics()

  useEffect(() => {
    if (projectId) {
      fetchStatistics({ projectId })
    }
  }, [fetchStatistics, projectId])

  // 列表-分页
  const {
    AssetLedger: { useAssetLedgerApi },
  } = useApi('Facility')
  const {
    getAssetLedgerPage,
    ledgerPages,
    total,
    loading,
    changeAssetDeviceStatus,
    deleteAssetLedger,
    exportAssetLedger,
  } = useAssetLedgerApi()
  // 查询表单对象
  const [searchForm] = Form.useForm()
  // 查询参数
  const [params, getParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})
  // 分页参数
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  // 资产分类id
  const [classificationId, setClassificationId] = useState<string>()
  // 状态参数
  const [assetStatusId, setAssetStatusId] = useState(-1)
  const [auditStatus, setAuditStatus] = useState(-1)

  const AssetStatusMap = useMemo(() => {
    return new Map(assetStatusList.map((item) => [item.value, item.label]))
  }, [assetStatusList])

  useEffect(() => {
    if (!projectId) return
    getAssetLedgerPage({
      ...params,
      ...page,
      projectId,
      classificationId,
      assetStatusId: assetStatusId !== -1 ? assetStatusId : undefined,
      auditStatus: auditStatus !== -1 ? auditStatus : undefined,
    })
  }, [auditStatus, getAssetLedgerPage, page, params, assetStatusId, classificationId, projectId])

  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'assetStatusId',
        title: '资产状态',
        filters: assetStatusList,
        filterVal: assetStatusId,
        onFilter: setAssetStatusId,
        render: (v: string) => AssetStatusMap.get(v),
      },
      {
        key: 'auditStatus',
        title: '审核状态',
        filters: AssetAuditStatusOpt,
        filterVal: auditStatus,
        onFilter: setAuditStatus,
        render: (v: number) => {
          return <AuditStatusTd status={v}>{AssetAuditStatusMap.get(v) || '--'}</AuditStatusTd>
        },
      },
    ],
  })

  const [qrCodeInfo, setQrCodeInfo] = useState({ c: '', i: '', t: '', p: '' })
  const [deviceName, setDeviceName] = useState<string>()
  // 二维码下载
  const [showDownloadQrcode, setShowDownloadQrcode] = useState(false)
  const onDownloadQrCode = (record: typeof ledgerPages[0]) => {
    setShowDownloadQrcode(true)
    setDeviceName(record.deviceName)
    setQrCodeInfo({
      c: record.deviceNumber,
      i: `${record.id}`,
      t: record.classificationId,
      p: `${record.projectId}`,
    })
  }

  // 变更状态表单
  const [changeStatusForm] = Form.useForm()

  const [id, setId] = useState<number>()

  // 变更状态
  const [showChangeStatus, setShowChangeStatus] = useState(false)
  const onChangeStatus = (record: typeof ledgerPages[0]) => {
    setShowChangeStatus(true)
    console.log(record)
    setId(record.id)
    changeStatusForm.setFieldsValue({
      deviceName: record.deviceName,
      deviceNumber: record.deviceNumber,
      oldAssetStatusId: record.assetStatusId,
      assetStatusId: record.assetStatusId,
      stopUseDate: record.stopUseDate ? dayjs(record.stopUseDate) : undefined,
      extendRemark: record.extendRemark,
    })
  }

  // 删除
  const onDelete = (record: typeof ledgerPages[0]) => {
    deleteAssetLedger(
      {
        id: record.id,
      },
      () => {
        if (page.pageNum > 1 && ledgerPages.length === 1) {
          setPage((p) => ({
            ...p,
            pageNum: p.pageNum - 1,
          }))
        } else {
          setPage((p) => ({ ...p }))
        }
      },
    )
  }

  const onAction = (type: string, record: typeof ledgerPages[0]) => {
    switch (type) {
      case 'overview':
        navigate(location.pathname + '/3?id=' + record.id + '&projectId=' + record.projectId)
        break
      case 'edit':
        navigate(location.pathname + '/2?id=' + record.id)
        break
      case 'delete':
        onDelete(record)
        break
      case 'qrcode':
        onDownloadQrCode(record)
        break
      case 'change':
        onChangeStatus(record)
        break
      default:
        break
    }
  }

  const [columns] = useColumn({
    _columns: filterColumn,
    actions: ['overview', 'edit', 'delete', 'change', 'qrcode'],
    fixed: 'right',
    width: 160,
    onClick: onAction,
    renderCustom: {
      change: () => <a>变更状态</a>,
      qrcode: (record: typeof ledgerPages[0]) => {
        // 已通过
        if (record.auditStatus === 2 || record.auditStatus === 3) {
          return <a>二维码</a>
        }
        return null
      },
    },
  })

  // 功能按钮点击事件
  const onFuncClick = (key: string) => {
    switch (key) {
      case 'add':
        navigate(location.pathname + '/1')
        break
      case 'export':
        exportAssetLedger.run({
          projectId,
          classificationId,
          assetStatusId: assetStatusId !== -1 ? assetStatusId : undefined,
          auditStatus: auditStatus !== -1 ? auditStatus : undefined,
        })
        break

      default:
        break
    }
    console.log(key)
  }

  // 查询
  const onSearch = () => {
    getParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }
  // 重置
  const onReset = () => {
    searchForm.resetFields()
    getParams()
    setAuditStatus(-1)
    setAssetStatusId(-1)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  // 提交变更状态
  const onSubmitChangeStatus = (values: any) => {
    console.log(values)
    if (!id) return
    changeAssetDeviceStatus.run(
      {
        ...values,
        id,
      },
      () => {
        setShowChangeStatus(false)
        setPage((p) => ({ ...p }))
      },
    )
  }

  return (
    <MainWithFixedLeft
      treeContainerStyle={{ width: 220 }}
      tree={<Tree onCheck={(v) => setClassificationId(v.join(','))} />}
    >
      <NewTitle
        renderOperate={
          <SelectWithCache
            style={{ width: 200 }}
            options={projectOptions}
            value={projectId}
            onChange={setProjectId}
            initValue={true}
            cacheKey="selectedCache-LedgerProject"
          />
        }
      />
      <StatisCard data={statistics} loading={statLoading}/>
      <NewTitle
        renderOperate={
          <FuncButton
            onClick={onFuncClick}
            code={['add', 'import', 'export']}
            render={{
              // download: (
              //   <Button icon="download" type="primary">
              //     下载二维码
              //   </Button>
              // ),
              import: (
                <Import
                  module="facilityAssetLedger"
                  onSuccess={() =>
                    setPage((p) => ({
                      ...p,
                      pageNum: 1,
                    }))
                  }
                />
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={ledgerPages}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <QrCodeDownload
        qrCodeInfo={qrCodeInfo}
        deviceName={deviceName}
        visible={showDownloadQrcode}
        onCancel={() => setShowDownloadQrcode(false)}
      />
      <ChangeStatus
        form={changeStatusForm}
        visible={showChangeStatus}
        onCancel={() => setShowChangeStatus(false)}
        assetStatusList={assetStatusList}
        onFinish={onSubmitChangeStatus}
        confirmLoading={changeAssetDeviceStatus.loading}
      />
    </MainWithFixedLeft>
  )
}

export default Ledger
