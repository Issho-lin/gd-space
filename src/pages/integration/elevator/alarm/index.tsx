/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:24:32
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-06 16:32:41
 * @Description: 集成系统-电梯管理-告警列表
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { NewTitle, FuncButton, Table, DataPanel, Button } from '@/components'
import FilterForm from './filter'
import { extra } from './const'
import { useApi, useColumn, useTable } from '@/hooks'
// import { Detail } from './detail'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { Form } from 'antd'
import dayjs from 'dayjs'
import Main from '@/layouts/main'
import { Detail } from '@/pages/operate/alarmCenter/list/detail'
import CloseAlarm from '@/pages/operate/alarmCenter/list/closeAlarm'

const ElevatorAlarm: React.FC<{ categoryIds?: string; subCategoryIds?: string }> = ({
  categoryIds,
  subCategoryIds,
}) => {
  const {
    Elevator: {
      useFetchStatisticAlarmInfoApi,
      useFetchWarningListApi,
      useExportWarningExcelApi,
      useRemoveAlarmApi,
    },
  } = useApi('Integration')
  const {
    statisticAlarmInfo,
    fetchStatisticAlarmInfo,
    loading: statLoading,
  } = useFetchStatisticAlarmInfoApi()
  const { warningList, total, fetchWarningList, loading } = useFetchWarningListApi()
  const { exportWarningExcel, exportLoading } = useExportWarningExcelApi()
  const { removeAlarm, loading: removeLoading } = useRemoveAlarmApi()

  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()
  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  //产品数据面板
  const categoryId = useMemo(() => {
    return categoryIds ?? 'smart_building_control'
  }, [categoryIds])

  const subCategoryId = useMemo(() => {
    return subCategoryIds ?? 'elevator_equipment'
  }, [subCategoryIds])

  // const [subCategoryId] = useState('elevator_equipment')
  // const { useFetchProductSubCategoryOptionsApi } = useApi('Common')
  // const { subCategoryOptions, fetchProductSubCategoryOptions } =
  //   useFetchProductSubCategoryOptionsApi()

  // useEffect(() => {
  //   fetchProductSubCategoryOptions({ productCategoryId: categoryId })
  // }, [categoryId, fetchProductSubCategoryOptions])

  const getStaticData = useCallback(() => {
    fetchStatisticAlarmInfo({
      categoryId: categoryId,
      subCategoryId,
    })
  }, [categoryId, fetchStatisticAlarmInfo, subCategoryId])

  const dataList = useMemo(() => {
    return [
      {
        label: '未消警',
        value: statisticAlarmInfo?.notRemoveAlarmTotal,
      },
      {
        label: '已消警',
        value: statisticAlarmInfo?.removeAlarmTotal,
      },
      {
        label: '全部',
        value: statisticAlarmInfo?.total,
      },
      {
        label: '最近24小时告警次数',
        value: statisticAlarmInfo?.lastAlarmTotal,
      },
    ]
  }, [
    statisticAlarmInfo?.lastAlarmTotal,
    statisticAlarmInfo?.notRemoveAlarmTotal,
    statisticAlarmInfo?.removeAlarmTotal,
    statisticAlarmInfo?.total,
  ])

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)
  const [detailData, setDetailData] = useState({})
  const [deviceId, setDeviceId] = useState<number>()

  useEffect(() => {
    fetchWarningList({
      ...page,
      ...filters,
      categoryId: categoryId,
      subCategoryId: subCategoryId ? subCategoryId : undefined,
      projectIds: filters.projectIds ? [filters.projectIds] : undefined,
    })
  }, [categoryId, fetchWarningList, filters, page, subCategoryId])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  const [visible, setVisible] = useState(false)

  // const [modal, contextHolder] = Modal.useModal()

  const [alarmForm] = Form.useForm()
  const [showAlarm, setShowAlarm] = useState(false)
  const [closeAlarmId, setCloseAlarmId] = useState<any>()

  const closeFinish = useCallback(() => {
    setShowAlarm(false)
    setCloseAlarmId(undefined)
    onSearch()
  }, [onSearch])

  const onAlarmFinish = useCallback(
    (values) => {
      console.log(values, '111')
      const params = {
        fireAlarmReasons: parseInt(values.alarmReasonType, 10),
        fireAlarmReasonsDesc: values.alarmReason,
        fireAlarmReasonsRemak: values.illustrate,
        id: closeAlarmId,
      }
      removeAlarm(
        {
          ...params,
        },
        () => {
          closeFinish()
        },
      )
    },
    [closeAlarmId, closeFinish, removeAlarm],
  )

  const handleAction = useCallback(
    (type, record) => {
      if (type === 'closeAlarm') {
        // modal.confirm({
        //   title: '您是否确定消警?',
        //   className: 'confirm-modal',
        //   centered: true,
        //   onOk: async () => {
        //     return await removeAlarm({ id: record.id }, () => {
        //       message.success('消警成功！')
        //       updateFilters()
        //     })
        //   },
        // })
        setShowAlarm(true)
        setCloseAlarmId(record.id)
        return
      }
      if (type === 'detail') {
        console.log(record)
        setVisible(true)
        setDeviceId(record.deviceId)
        setDetailData({
          ...record,
          alarmTime: record.alarmTime ? dayjs(record.alarmTime).format('YYYY-MM-DD HH:mm:ss') : '',
          removeAlarmTime: record.removeAlarmTime
            ? dayjs(record.removeAlarmTime).format('YYYY-MM-DD HH:mm:ss')
            : '',
        })
        return
      }
    },
    [],
  )

  const _columns = useMemo(() => {
    let main = [
      {
        key: 'projectName',
        title: '项目名称',
      },
    ]

    if (categoryIds === 'energy_consu') {
      main = [
        {
          key: 'projectName',
          title: '项目名称',
        },
        {
          key: 'name',
          title: '告警名称',
        },
      ]
    }

    return [...main, ...extra]
  }, [categoryIds])

  const [columns] = useColumn({
    _columns,
    actions: ['detail', 'closeAlarm'],
    fixed: 'right',
    width: 120,
    onClick: handleAction,
    disabled: (type, record: any) => {
      return type === 'closeAlarm' && record.status === 2
    },
  })

  const onClose = useCallback(() => {
    setVisible(false)
    setDetailData({})
  }, [])

  // 导出
  const handleExport = useCallback(() => {
    exportWarningExcel({
      ...filters,
      categoryId: categoryId,
      subCategoryId: subCategoryId,
      projectIds: filters.projectIds ? [filters.projectIds] : undefined,
    })
  }, [categoryId, exportWarningExcel, filters, subCategoryId])

  const onUpdate = useCallback(() => {
    getStaticData()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [getStaticData, setPage])

  useEffect(() => {
    getStaticData()
  }, [getStaticData])

  return (
    <Main>
      <DataPanel
        data={dataList}
        immediately={false}
        showSelect={false}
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
        dataSource={warningList}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />

      <Detail
        visible={visible}
        onClose={onClose}
        detailData={detailData}
        isInvadeAlarm={false}
        deviceId={deviceId}
      />
      <CloseAlarm
        visible={showAlarm}
        onCancel={() => {
          setShowAlarm(false)
          setCloseAlarmId(undefined)
        }}
        form={alarmForm}
        onFinish={onAlarmFinish}
        confirmLoading={removeLoading}
      />
      {/* {contextHolder} */}
    </Main>
  )
}
export default ElevatorAlarm
