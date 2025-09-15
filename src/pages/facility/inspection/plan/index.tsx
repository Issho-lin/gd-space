import { FuncButton, NewTitle, Form, Table } from '@/components'
import React, { useCallback, useEffect, useState } from 'react'
import { useColumns } from './const'
import { useApi, useTable } from '@/hooks'
import AddForm from './add'
import FilterForm from './filter'
import dayjs from 'dayjs'
import Detail from './detail'
import { message } from 'antd'
import Main from '@/layouts/main'
const InspectionPlan: React.FC = () => {
  const {
    InspectionPlan: { useInspectionPlanApi },
  } = useApi('Facility')
  const {
    total,
    loading,
    inspectionPlanPages,
    fetchInspectionplanPages,
    deleteInspectionPlanPages,
    generateInspectionPlanTask,
    switchInspectionPlanPages,
    createInspectionPlanPages,
    updateInspectionPlanPages,
    queryInspectionPlanPages,
  } = useInspectionPlanApi()
  const [visible, setVisible] = useState(false)
  const [initIsAlways, setInitIsAlways] = useState(false)
  const [visibleDetail, setVisibleDetail] = useState(false)
  const [inspectionPathId, setInspectionPathId] = useState<number>()
  const [initTargetKeys, setInitTargetKeys] = useState<{ pointId: number; stdItemId: number }[]>()
  const [detailData, setDetailData] = useState<any>()
  const [id, setId] = useState<number>()
  const [filterForm] = Form.useForm()
  const [addForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])
  const onOverView = useCallback(
    async (record) => {
      const planInfo = await queryInspectionPlanPages({ id: record.id })
      const _initTargetKeys = (planInfo?.stdItemList ?? []).map((item: any) => ({
        pointId: item.pointId,
        stdItemId: item.stdItemId,
      }))
      console.log(_initTargetKeys)

      setVisibleDetail(true)
      setDetailData({ ...planInfo, stdItemList: _initTargetKeys, pathName: record.pathName })
    },
    [queryInspectionPlanPages],
  )
  const onEdit = useCallback(
    async (record) => {
      setId(record.id)
      const planInfo = await queryInspectionPlanPages({ id: record.id })
      const params = {
        projectId: {
          value: planInfo?.projectId,
          key: planInfo?.projectId,
          label: planInfo?.projectName,
        },
        planName: planInfo?.planName,
        planType: planInfo?.planType,
        inspectionPathId: planInfo?.inspectionPathId,
        stdItemTypeId: planInfo?.stdItemTypeId,
        expectWorkingHours: planInfo?.expectWorkingHours + '',
        executeCycle: planInfo?.executeCycle,
        startDate: dayjs(planInfo?.startDate, 'YYYY-MM-DD'),
        endDate: dayjs(planInfo?.endDate, 'YYYY-MM-DD'),
        startTime: dayjs(planInfo?.startTime, 'HH:mm:ss'),
        endTime: dayjs(planInfo?.endTime, 'HH:mm:ss'),
        isAlways: [!!planInfo?.isAlways],
      }
      const _initTargetKeys = (planInfo?.stdItemList ?? []).map((item: any) => ({
        pointId: item.pointId,
        stdItemId: item.stdItemId,
      }))
      setVisible(true)
      setInitTargetKeys(_initTargetKeys)
      setInitIsAlways(!!planInfo?.isAlways)
      setInspectionPathId(planInfo?.inspectionPathId)
      addForm.setFieldsValue(params)
    },
    [addForm, queryInspectionPlanPages],
  )
  const onDelete = useCallback(
    (record) => {
      deleteInspectionPlanPages({ id: record.id }, () => {
        setPage({ pageNum: 1 })
        updateFilters()
      })
      return
    },
    [deleteInspectionPlanPages, setPage, updateFilters],
  )
  const handleAction = (type: string, record: any) => {
    if (type === 'overview') onOverView(record)
    if (type === 'edit') onEdit(record)
    if (type === 'delete') onDelete(record)
    if (type === 'inspection') {
      generateInspectionPlanTask(record.id, () => {
        updateFilters()
        message.success('触发成功')
      })
    }
  }
  const [columns] = useColumns((record, checked) => {
    switchInspectionPlanPages.run({ id: record.id, status: Number(checked) as 0 | 1 }, () => {
      setPage((p) => ({ ...p }))
    })
  }, handleAction)
  const onAddPlan = () => {
    setVisible(true)
  }
  const onCancel = useCallback(() => {
    setVisible(false)
    setId(undefined)
    setInitTargetKeys(undefined)
    setInitIsAlways(false)
    setInspectionPathId(undefined)
    addForm?.resetFields()
  }, [addForm])
  const onFinish = (values: any) => {
    console.log('提交表单 状态', { values })
    if (id) {
      updateInspectionPlanPages.run(
        {
          ...values,
          id,
        },
        () => {
          setPage({ pageNum: 1 })
          updateFilters()
          onCancel()
        },
      )
    } else {
      createInspectionPlanPages.run(
        {
          ...values,
        },
        () => {
          setPage({ pageNum: 1 })
          updateFilters()
          onCancel()
        },
      )
    }
  }
  const fetchList = useCallback(() => {
    fetchInspectionplanPages({ ...filters, ...page })
  }, [fetchInspectionplanPages, filters, page])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <Main>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAddPlan} />}>
        <FilterForm form={filterForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        columns={columns}
        dataSource={inspectionPlanPages}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <AddForm
        form={addForm}
        id={id}
        onFinish={onFinish}
        initIsAlways={initIsAlways}
        inspectionPathId={inspectionPathId}
        visible={visible}
        onClose={onCancel}
        initTargetKeys={initTargetKeys}
        confirmLoading={createInspectionPlanPages.loading || updateInspectionPlanPages.loading}
      />
      <Detail
        visible={visibleDetail}
        onClose={() => {
          setVisibleDetail(false)
          setDetailData(undefined)
        }}
        detailData={detailData}
      />
    </Main>
  )
}
export default InspectionPlan
