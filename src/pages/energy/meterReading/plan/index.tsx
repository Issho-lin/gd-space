/*
 * @Author: linqibin
 * @Date: 2024-08-12 16:22:28
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-05 10:44:11
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import SearchForm from './search'
import { Form, Switch } from 'antd'
import { useEffect, useReducer, useState } from 'react'
import { _columns } from './const'
import { useApi, useColumn } from '@hooks'
import { Button, FuncButton, NewTitle, Table } from '@components'
import CreateModal from './create'
import DetailModal from './detail'
import dayjs from 'dayjs'
import ProjectSelect from '../../common/project'

const MeterReadingPlan: React.FC = () => {
  const { useMeterPlanApi } = useApi('MeterReadingPlan')
  const {
    getMeterReadingPlanPages,
    records,
    loading,
    total,
    getMeterReadingPlanDetail,
    detail,
    saveOrUpdateReadingPlan,
    confirmLoading,
    exportMeterReadingPlan,
    exportLoading,
  } = useMeterPlanApi()

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    const { time, ...rest } = searchForm.getFieldsValue()
    const effectiveCycle = time?.map((item) => dayjs(item).format('YYYY-MM-DD'))?.join('~')
    return { ...rest, effectiveCycle }
  }, {})

  const [projectId, setProjectId] = useState<number>()
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const onSearch = () => {
    console.log('onSearch')
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  useEffect(() => {
    if (!projectId) return
    getMeterReadingPlanPages({ ...queryParams, ...page, projectId })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queryParams, page, projectId])

  const [showModal, setShowModal] = useState(false)
  const [form] = Form.useForm()

  const [id, setId] = useState<number>()
  const [enable, setEnable] = useState<boolean>()

  const onCreate = () => {
    setShowModal(true)
    setId(undefined)
    setEnable(undefined)
  }

  const onEdit = (record: (typeof records)[0]) => {
    console.log(record)
    setShowModal(true)
    setId(record.id)
    setEnable(record.enable)
    const items: string[] = []
    if (record.dosageRequired) {
      items.push('dosageRequired')
    }
    if (record.currentReadingRequired) {
      items.push('currentReadingRequired')
    }
    if (record.previousReadingRequired) {
      items.push('previousReadingRequired')
    }
    if (record.meterReadingTimeRequired) {
      items.push('meterReadingTimeRequired')
    }
    form.setFieldsValue({
      planName: record.planName,
      meterType: record.meterType,
      items,
      effectiveCycle: record.effectiveCycle
        ? record.effectiveCycle.split('~').map((item) => dayjs(item))
        : undefined,
      executeCycle: record.executeCycle,
      executeTime: record.executeTime
        ? record.executeTime.split('~').map((item) => dayjs(item, 'HH:mm'))
        : undefined,
      expirationReminderTime: record.expirationReminderTime,
      meterIds: record.meterIds.split(','),
    })
    if (!record.cycleDimension) {
      return
    }
    if (record.executeCycle === 'week') {
      form.setFieldValue('timeWeek', record.cycleDimension)
    } else if (record.executeCycle === 'month') {
      form.setFieldValue('timeMonth', record.cycleDimension)
    }
  }

  const onFinish = (data: any) => {
    saveOrUpdateReadingPlan({ ...data, id, projectId, enable: enable ?? true }).then(() => {
      if (id) {
        setPage((p) => ({ ...p }))
      } else {
        setPage((p) => ({ ...p, pageNum: 1 }))
      }
      setShowModal(false)
    })
  }

  const [showDetail, setShowDetail] = useState(false)

  const onDetail = (record: (typeof records)[0]) => {
    console.log(record)
    getMeterReadingPlanDetail({ id: record.id })
    setShowDetail(true)
  }

  const onExport = () => {
    exportMeterReadingPlan({ ...queryParams, projectId })
  }

  const onSwitch = (record: (typeof records)[0]) => {
    if (!projectId) return
    setId(record.id)
    saveOrUpdateReadingPlan({
      id: record.id,
      projectId,
      planName: record.planName,
      meterType: record.meterType,
      enable: !record.enable,
      currentReadingRequired: record.currentReadingRequired,
      previousReadingRequired: record.previousReadingRequired,
      dosageRequired: record.dosageRequired,
      meterReadingTimeRequired: record.meterReadingTimeRequired,
      meterIds: record.meterIds,
      effectiveCycle: record.effectiveCycle,
      executeCycle: record.executeCycle,
      cycleDimension: record.cycleDimension,
      executeTime: record.executeTime,
      expirationReminderTime: record.expirationReminderTime,
    }).then(() => {
      setPage((p) => ({ ...p }))
    })
  }

  const [columns] = useColumn({
    _columns: [
      ..._columns,
      {
        title: '启用/停用',
        key: 'enable',
        render: (v: boolean, record: (typeof records)[0]) => {
          return (
            <Switch value={v} loading={confirmLoading && !!id} onChange={() => onSwitch(record)} />
          )
        },
      },
      {
        title: '计划状态',
        key: 'planStatus',
      },
    ],
    actions: ['edit', 'detail'],
    width: 120,
    fixed: 'right',
    onClick: (actionType, record) => {
      console.log(actionType, record)
      if (actionType === 'edit') {
        onEdit(record)
      } else {
        onDetail(record)
      }
    },
  })

  return (
    <Main>
      <ProjectSelect value={projectId} onChange={setProjectId} />
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add', 'export']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onCreate}>
                  新增
                </Button>
              ),
              export: (
                <Button icon="export" type="primary" onClick={onExport} loading={exportLoading}>
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        order
        rowKey="id"
        columns={columns}
        dataSource={records}
        loading={loading}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
      <CreateModal
        title="新增计划"
        visible={showModal}
        onClose={() => setShowModal(false)}
        form={form}
        onFinish={onFinish}
        confirmLoading={confirmLoading}
        projectId={projectId}
      />
      <DetailModal visible={showDetail} onClose={() => setShowDetail(false)} data={detail} />
    </Main>
  )
}
export default MeterReadingPlan
