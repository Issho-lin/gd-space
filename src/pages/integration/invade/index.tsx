/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:31:10
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-25 10:33:14
 * @Description: 集成系统-入侵报警
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NewTitle, FuncButton, Table, Form, Button } from '@/components'
import FilterForm from './filter'
import { _columns } from './const'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import ModalForm from './modal'
import type { InvadeAlarmType } from '@/api/integration/invade'
import dayjs from 'dayjs'
import CloseAlarm from './closeAlarm'
import Main from '@/layouts/main'

const InvadeAlarm: React.FC = () => {
  const {
    InvadeAlarm: { useInvadeAlarmApi },
  } = useApi('Integration')
  const {
    fetchInvadeAlarmList,
    alarmList,
    total,
    loading,
    getInvadeAlarmDetail,
    handleInvadeAlarm,
    handleLoading,
    cancelInvadeAlarm,
    canLoading,
    exportInvadeAlarm,
    exportLoading,
  } = useInvadeAlarmApi()

  const [filterForm] = Form.useForm()
  const { pageNum, pageSize, setPage, updateFilters, filters } = useTable(filterForm)

  const searchParams = useMemo(() => {
    const { time } = filters
    let startTime, endTime
    if (time?.length) {
      ;[startTime, endTime] = time.map((item: any) => dayjs(item).format('YYYY-MM-DD'))
    }
    return {
      ...filters,
      startTime,
      endTime,
      time: undefined,
    }
  }, [filters])

  const fetchList = useCallback(() => {
    fetchInvadeAlarmList({
      pageNum,
      pageSize,
      ...searchParams,
    })
  }, [fetchInvadeAlarmList, searchParams, pageNum, pageSize])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const [showModal, setShowModal] = useState(false)
  const [modalType, setModalType] = useState('detail')
  const [imagePath, setImagePath] = useState('')
  const [form] = Form.useForm()

  const [closeForm] = Form.useForm()
  const [showClose, setShowClose] = useState(false)
  const [deviceCode, setDeviceCode] = useState<string>()
  const [id, setId] = useState<number>()

  const handleCloseAlarm = (record: InvadeAlarmType) => {
    // Modal.confirm({
    //   title: '您是否确定消警?',
    //   className: 'confirm-modal',
    //   onOk: () => {
    //     cancelInvadeAlarm(
    //       {
    //         id: record.id,
    //       },
    //       () => {
    //         fetchList()
    //       },
    //     )
    //   },
    // })
    setShowClose(true)
    setId(record.id)
    setDeviceCode(record.deviceCode)
  }

  const onAction = async (type: string, record: InvadeAlarmType) => {
    if (type === 'closeAlarm') {
      handleCloseAlarm(record)
      return
    }
    setModalType(type)
    setShowModal(true)
    setImagePath(record.imagePath)
    const data = await getInvadeAlarmDetail({
      id: record.id,
    })
    if (data) {
      form.setFieldsValue({
        ...data,
        id: record.id,
        scenePicture: [
          data.scenePicture1,
          data.scenePicture2,
          data.scenePicture3,
          data.scenePicture4,
          data.scenePicture5,
        ],
        processedPicture: [
          data.processedPicture1,
          data.processedPicture2,
          data.processedPicture3,
          data.processedPicture4,
          data.processedPicture5,
        ],
      })
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'handle', 'closeAlarm'],
    fixed: 'right',
    width: 120,
    onClick: onAction,
    renderCustom: {
      handle: (record: InvadeAlarmType) => {
        if (record.productCode === 'mq1NQCT5Wz4v') {
          return null
        }
        return <a>处理</a>
      },
      closeAlarm: (record: InvadeAlarmType) => {
        if (record.productCode === 'mq1NQCT5Wz4v') {
          return null
        }
        return <a>消警</a>
      },
    },
    disabled: (type, record: InvadeAlarmType) => {
      return (type === 'handle' || type === 'closeAlarm') && record.handlingStatus === 2
    },
  })

  const handleExport = () => {
    exportInvadeAlarm({ ...searchParams })
  }

  const handleSubmit = (values: any) => {
    handleInvadeAlarm(values, () => {
      setShowModal(false)
      fetchList()
    })
  }

  const onSearch = () => {
    updateFilters()
    setPage({ pageNum: 1 })
  }

  const onCloseFinish = (values: any) => {
    console.log(values)
    cancelInvadeAlarm(
      {
        id,
        ...values,
        name: undefined,
      },
      () => {
        setShowClose(false)
        setPage((p) => ({ ...p }))
      },
    )
  }

  return (
    <Main>
      {/* <SubTitle paged>入侵报警</SubTitle> */}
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
        rowKey="id"
        columns={columns}
        dataSource={alarmList}
        total={total}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <ModalForm
        visible={showModal}
        type={modalType}
        onCancel={() => setShowModal(false)}
        form={form}
        onFinish={handleSubmit}
        imagePath={imagePath}
        confirmLoading={handleLoading}
      />
      <CloseAlarm
        visible={showClose}
        onCancel={() => {
          setShowClose(false)
        }}
        form={closeForm}
        onFinish={onCloseFinish}
        deviceId={deviceCode}
        confirmLoading={canLoading}
      />
    </Main>
  )
}
export default InvadeAlarm
