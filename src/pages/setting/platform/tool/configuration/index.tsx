/*
 * @Author: liuyue
 * @Date: 2024-11-20 14:11:23
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-18 10:49:53
 * @Description: 数据模板管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */

import { NewTitle, FuncButton, Table, Button, Form } from '@/components'
import { useApi, useColumn, useTable } from '@/hooks'
import { createContext, useCallback, useEffect, useMemo, useState } from 'react'
import { _columns } from './const'
import FilterForm from './filter'
import AddModel from './add'
import Main from '@/layouts/main'
import DeviceSelect from './device'
import ReleaseModel from './release'
import DataSourceConfigModel from './dataSourceConfig'
import DataSimulation from './dataSimulation'
import { message } from 'antd'

export const ModeContext = createContext({ projectId: '' })
const Configuration: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const { useRecordAPi } = useApi('Tool')
  const {
    total,
    recordList,
    fetchRecordList,
    dispatchAddOrUpdateRecordList,
    dispatchDeleteRecordList,
    loading,
    confirmLoading,
    setDataSource,
    setDataImitate,
    saveRecordDevice,
  } = useRecordAPi()

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({
      pageNum: 1,
    })
  }, [setPage, updateFilters])

  const fetchList = useCallback(() => {
    if (!filters?.projectId) return
    fetchRecordList({
      ...page,
      ...filters,
    })
  }, [filters, fetchRecordList, page])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  //新增编辑
  const [addForm] = Form.useForm()
  const [showAdd, setShowAdd] = useState(false)
  const [editId, setEditId] = useState<any>()

  const onCancel = useCallback(() => {
    setShowAdd(false)
    addForm.resetFields()
    setEditId(undefined)
  }, [addForm])

  const onAdd = useCallback(() => {
    setShowAdd(true)
    addForm.resetFields()
    setEditId(undefined)
  }, [addForm])

  const onFinish = useCallback(
    (values) => {
      console.log(values, 'onFinish')
      if (!!values.id) {
        //编辑
        dispatchAddOrUpdateRecordList({ ...values }, () => {
          setPage((p) => ({ ...p }))
          onCancel()
        })
      } else {
        dispatchAddOrUpdateRecordList({ ...values }, () => {
          setPage((p) => ({ ...p, pageNum: 1 }))
          onCancel()
        })
      }
    },
    [dispatchAddOrUpdateRecordList, onCancel, setPage],
  )
  //关联设备
  const [showBind, setShowBind] = useState(false)
  const [templateId, setTemplateId] = useState()

  const onBindClose = useCallback(() => {
    setShowBind(false)
    setEditId(undefined)
    setTemplateId(undefined)
  }, [])

  const onBindFinish = useCallback(
    (data) => {
      if (!editId) return
      saveRecordDevice(
        {
          recordId: editId,
          deviceList: data,
        },
        () => {
          setShowBind(false)
          setEditId(undefined)
          setTemplateId(undefined)
          setPage((p) => ({ ...p }))
        },
      )
    },
    [editId, saveRecordDevice, setPage],
  )

  //删除
  const onDelete = (record: (typeof recordList)[0]) => {
    dispatchDeleteRecordList({ id: record.id }, () => {
      if (recordList.length === 1 && page.pageNum > 1) {
        setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
      } else {
        setPage((p) => ({ ...p }))
      }
    })
  }
  //发布
  const [showRelease, setShowRelease] = useState(false)

  const onReleaseClose = useCallback(() => {
    setShowRelease(false)
    setEditId(undefined)
  }, [])

  //设置数据源
  const [dataSourceForm] = Form.useForm()
  const [showDataSource, setShowDataSource] = useState(false)
  const [slaveUrl, setSlaveUrl] = useState('')

  const onDataSourceCancel = useCallback(() => {
    setShowDataSource(false)
    dataSourceForm.resetFields()
    setEditId(undefined)
    setSlaveUrl('')
  }, [dataSourceForm])

  const onDataSourceFinish = useCallback(
    (values) => {
      setDataSource(values, () => {
        onDataSourceCancel()
        setPage((p) => ({ ...p }))
      })
    },
    [onDataSourceCancel, setDataSource, setPage],
  )

  //设置数据源
  const [dataSimulationForm] = Form.useForm()
  const [showDataSimulation, setShowDataSimulation] = useState(false)

  const onDataSimulationCancel = useCallback(() => {
    setShowDataSimulation(false)
    dataSimulationForm.resetFields()
    setEditId(undefined)
  }, [dataSimulationForm])

  const onDataSimulationFinish = useCallback(
    (values) => {
      setDataImitate(values, () => {
        // onDataSimulationCancel()
        // setPage((p) => ({ ...p }))
        message.success('消息已发送')
      })
    },
    [setDataImitate],
  )

  const handleAction = (type: string, record: any) => {
    if (type === 'edit') {
      setShowAdd(true)
      setEditId(record.id)
      addForm?.setFieldsValue({ ...record, thumb: [record.thumb] })
      return
    }
    if (type === 'delete') {
      onDelete(record)
      return
    }
    if (type === 'associatedDevice') {
      setEditId(record.id)
      setShowBind(true)
      setTemplateId(record.templateId)
      return
    }

    const host = window.location.port
      ? `${window.location.hostname}:${window.location.port}`
      : window.location.hostname

    if (type === 'configDesign') {
      window.open(
        `${window.location.protocol}//${host}` +
          `/zutai/editor?deviceId=${record.id}&projectId=${filters?.projectId}`,
        '_blank',
      )
    }
    if (type === 'configPreview') {
      window.open(
        `${window.location.protocol}//${host}` +
          `/zutai/preview?deviceId=${record.id}&projectId=${filters?.projectId}`,
        '_blank',
      )
    }
    if (type === 'release') {
      setEditId(record.id)
      setShowRelease(true)
    }

    if (type === 'dataSourceConfig') {
      setShowDataSource(true)
      setEditId(record.id)
      dataSourceForm?.setFieldsValue({ ...record })
      setSlaveUrl(record.slaveUrl)
    }

    if (type === 'dataSimulation') {
      setShowDataSimulation(true)
      setEditId(record.id)
      dataSimulationForm?.setFieldsValue({ ...record })
    }
  }

  const [columns] = useColumn({
    _columns: _columns,
    actions: [
      'associatedDevice',
      'configDesign',
      'configPreview',
      'edit',
      'release',
      'dataSourceConfig',
      'dataSimulation',
      'delete',
    ],
    showCount: 5,
    fixed: 'right',
    onClick: handleAction,
    width: 350,
    renderCustom: {
      associatedDevice: (record: any) => {
        return <div>关联设备({record.deviceCount})</div>
      },
    },
  })

  // context透传值
  const providerValue = useMemo(() => {
    return {
      projectId: filters?.projectId,
    }
  }, [filters?.projectId])

  return (
    <ModeContext.Provider value={providerValue}>
      <Main>
        <NewTitle
          renderOperate={
            <FuncButton
              code={['add']}
              render={{
                add: (
                  <Button type="primary" icon="add" onClick={onAdd}>
                    新增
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
          dataSource={recordList}
          rowKey="id"
          current={pageNum}
          pageSize={pageSize}
          onPageChange={setPage}
          total={total}
          order
          loading={loading}
        />

        <AddModel
          onFinish={onFinish}
          form={addForm}
          onOk={() => {
            addForm.submit()
          }}
          onCancel={onCancel}
          showModal={showAdd}
          id={editId}
          confirmLoading={confirmLoading}
          projectOptions={projectOptions}
        />
        <DeviceSelect
          visible={showBind}
          onCancel={onBindClose}
          onSubmit={onBindFinish}
          templateId={templateId}
          id={editId}
        />

        <ReleaseModel visible={showRelease} onCancel={onReleaseClose} id={editId} />

        <DataSourceConfigModel
          onFinish={onDataSourceFinish}
          form={dataSourceForm}
          onOk={() => {
            dataSourceForm.submit()
          }}
          onCancel={onDataSourceCancel}
          visible={showDataSource}
          slaveUrl={slaveUrl}
          id={editId}
        />

        <DataSimulation
          onFinish={onDataSimulationFinish}
          form={dataSimulationForm}
          onOk={() => {
            dataSimulationForm.submit()
          }}
          onCancel={onDataSimulationCancel}
          visible={showDataSimulation}
          id={editId}
        />
      </Main>
    </ModeContext.Provider>
  )
}
export default Configuration
