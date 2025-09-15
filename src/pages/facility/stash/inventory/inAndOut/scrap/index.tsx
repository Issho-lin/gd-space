/*
 * @Author: linqibin
 * @Date: 2023-07-27 16:19:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 15:11:36
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, FuncButton, Modal, NewTitle, Table } from '@/components'
import SearchForm from './search'
import { STATUS_OPTIONS, _columns } from './const'
import { useApi, useColumn, useFilters } from '@/hooks'
import { useCallback, useEffect, useReducer, useState } from 'react'
import AddForm from './add'
import Detail from './detail'
import dayjs from 'dayjs'

const Subscribe: React.FC = () => {
  const {
    StashScrap: { useStashScrapApi },
  } = useApi('Facility')
  const { getScrapPages, scrapPages, total, loading, postScrap, getIsInventory } = useStashScrapApi()

  const [searchForm] = Form.useForm()

  const [status, setStatus] = useState()

  //   查询参数
  const [queryParams, getQueryParams] = useReducer(() => {
    const params = searchForm.getFieldsValue()
    const [submitStartTime, submitEndTime] = (params.time ?? []).map((item: any) =>
      dayjs(item).format('YYYY-MM-DD'),
    )
    return {
      ...params,
      submitStartTime,
      submitEndTime,
      time: undefined,
    }
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const onSearch = () => {
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    getQueryParams()
  }

  const onReset = () => {
    searchForm.resetFields()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    getQueryParams()
  }

  const fetchList = useCallback(() => {
    getScrapPages({
      ...page,
      ...queryParams,
      recordStatus: status === -1 ? undefined : status,
    })
  }, [getScrapPages, page, queryParams, status])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const [showAdd, setShowAdd] = useState(false)

  const [form] = Form.useForm()

  const onAdd = () => {
    setShowAdd(true)
  }

  const [filterColumns] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'recordStatusName',
        title: '状态',
        filters: STATUS_OPTIONS,
        filterVal: status,
        onFilter: setStatus,
      },
    ],
  })
  const [modal, contextHolder] = Modal.useModal()
  const [id, setId] = useState<number>()
  const onFinish = async (values: any) => {
    const res = await getIsInventory.runAsync({
      storehouseId: values.storehouseId,
      materialIds: values.scrapMaterials?.map((item: any) => item.materialId),
    })
    if (res === 1) {
      modal.confirm({
        title:
          '你提交的申请中含有正在盘点的物料，点击确定为您加入排队，并请留意后续提醒消息，点击确定生成一条状态为【排队中】的报废记录',
        centered: true,
        onOk: async () => {
          return await postScrap.runAsync(values, () => {
            setPage((p) => ({
              ...p,
              pageNum: 1,
            }))
            setShowAdd(false)
          })
        },
      })
    } else {
      postScrap.run({ ...values, id }, () => {
        setPage((p) => ({
          ...p,
          pageNum: 1,
        }))
        setShowAdd(false)
        setId(undefined)
      })
    }
  }

  const [detailVisible, setDetailVisible] = useState(false)
  const [detailData, setDetailData] = useState<(typeof scrapPages)[0]>()
  const [isDraft, setIsDraft] = useState<boolean>(false)
  const [draftData, setDraftData] = useState<any>({})
  const onDetailCancel = useCallback(() => {
    setDetailVisible(false)
  }, [])

  const onAction = (type: string, record: (typeof scrapPages)[0]) => {
    if (type === 'detail') {
      setDetailVisible(true)
      setDetailData(record)
    }
    if (type === 'edit') {
      setShowAdd(true)
      setIsDraft(true)
      setId(record.id)
      console.log('edit', record)
      const _employeePersonList = {
        code: record?.approverCode,
        name: record?.approverName,
        mobile: record?.contactInformation,
        id: record?.approverEmployeeId,
        key: record?.approverEmployeeId,
      }
      setDraftData({
        _employeePersonList: [_employeePersonList],
        _projectId: record?.projectId,
        _storehouseId: record?.storehouseId,
        _scrapMaterialList: record?.scrapMaterialList.map((item) => ({
          ...item,
          unitName: item.unitOfMeasName,
        })),
        realName: record?.creatorName + `(${record?.creatorCode})`,
      })
      form.setFieldsValue({
        ...record,
        approverName: undefined,
      })
    }
  }
  const [columns] = useColumn({
    _columns: filterColumns,
    actions: ['detail', 'edit'],
    // actions: ['detail'],`
    fixed: 'right',
    width: 120,
    renderCustom: {
      edit: (record) => (record.recordStatus === 0 ? <a>编辑</a> : null),
    },
    onClick: onAction,
  })
  return (
    <>
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />}>
        <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={scrapPages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      <AddForm
        visible={showAdd}
        onClose={() => {
          setShowAdd(false)
          setIsDraft(false)
          setDraftData({})
        }}
        form={form}
        onFinish={onFinish}
        isDraft={isDraft}
        draftData={draftData}
        confirmLoading={getIsInventory.loading || postScrap.loading}
      />
      <Detail
        visible={detailVisible}
        onClose={onDetailCancel}
        data={detailData}
        fetchList={fetchList}
      />
      {contextHolder}
    </>
  )
}
export default Subscribe
