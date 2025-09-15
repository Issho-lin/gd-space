/*
 * @Author: linqibin
 * @Date: 2023-02-14 10:07:42
 * @LastEditors: linqibin
 * @LastEditTime: 2023-02-15 18:35:40
 * @Description: 集成系统-电子巡更-告警记录
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, FuncButton, Modal, NewTitle, Table } from '@/components'
import { useColumn, useTable } from '@/hooks'
import dayjs from 'dayjs'
import { useEffect, useMemo, useState } from 'react'
import { _columns } from './const'
import FilterForm from './filter'
import ModalForm from './modal'
import { useApi } from '@/hooks'
import type { PatrolAlarmType } from '@/api/integration/patrol'
import Main from '@/layouts/main'

const PatrolAlarm: React.FC = () => {
  const {
    Patrol: { usePatrolAlarmApi },
  } = useApi('Integration')
  const {
    fetchPatrolAlarm,
    alarmList,
    total,
    dispatchProcessAlarm,
    dispatchExportPatrolAlarm,
    dispatchRemoveAlarm,
  } = usePatrolAlarmApi()

  const [filterForm] = Form.useForm()

  const { pageNum, pageSize, setPage, updateFilters, filters } = useTable(filterForm)

  const searchParams = useMemo(() => {
    const { time } = filters
    let alarmStartTime, alarmEndTime
    if (time?.length) {
      ;[alarmStartTime, alarmEndTime] = time.map((item: any) => dayjs(item).format('YYYY-MM-DD'))
    }
    return {
      ...filters,
      alarmStartTime,
      alarmEndTime,
      time: undefined,
    }
  }, [filters])

  useEffect(() => {
    fetchPatrolAlarm({
      pageNum,
      pageSize,
      ...searchParams,
    })
  }, [searchParams, pageNum, pageSize, fetchPatrolAlarm])

  const handleExport = () => {
    dispatchExportPatrolAlarm(searchParams)
  }

  const onSearch = () => {
    updateFilters()
    setPage({ pageNum: 1 })
  }

  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState('detail')
  const [imagePath, setImagePath] = useState('')
  const [form] = Form.useForm()

  const handleCloseAlarm = (record: PatrolAlarmType) => {
    Modal.confirm({
      title: '您是否确定消警?',
      className: 'confirm-modal',
      onOk: () => {
        dispatchRemoveAlarm(
          {
            id: record.id,
          },
          updateFilters,
        )
      },
    })
  }

  const onAction = (type: string, record: PatrolAlarmType) => {
    if (type === 'closeAlarm') {
      handleCloseAlarm(record)
      return
    }
    setModalType(type)
    setShowModal(true)
    setImagePath(record.imagePath)
    form.setFieldsValue({
      ...record,
      processPicUrls: record.processPicUrls
        ? record.processPicUrls.map((item) => item.imagePath + item.url)
        : [null],
      eventLevel: +record.eventLevel > 0 ? +record.eventLevel : undefined,
    })
  }

  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'handle', 'closeAlarm'],
    fixed: 'right',
    width: 120,
    onClick: onAction,
    disabled: (type, record: PatrolAlarmType) => {
      return (type === 'handle' || type === 'closeAlarm') && record.status === 2
    },
  })

  const handleSubmit = (values: any) => {
    console.log(values)
    dispatchProcessAlarm(values, () => {
      updateFilters()
      setShowModal(false)
    })
  }

  return (
    <Main>
      <NewTitle renderOperate={<FuncButton code={['export']} onClick={handleExport} />}>
        <FilterForm form={filterForm} onSearch={onSearch} onReset={onSearch} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={alarmList}
        total={total}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
      />
      <ModalForm
        visible={showModal}
        type={modalType}
        onCancel={() => setShowModal(false)}
        form={form}
        onFinish={handleSubmit}
        imagePath={imagePath}
      />
    </Main>
  )
}
export default PatrolAlarm
