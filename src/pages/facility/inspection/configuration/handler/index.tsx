import { Form, Table, NewTitle, FuncButton, Button } from '@/components'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useContext, useEffect, useState } from 'react'
import { DefaultValuesContext } from '../index'
import CreateForm from './create'
import type { InspectionType } from '@/api/facility'
import Detail from './detail'

const Handler: React.FC = () => {
  const { projectOptions } = useContext(DefaultValuesContext)
  const [form] = Form.useForm()
  const { page, pageNum, pageSize, setPage } = useTable()
  const [visible, setVisible] = useState<boolean>(false)
  const [detailData, setDetailData] = useState<InspectionType.ResHandlerPagesList>()
  const [detailVisible, setDetailVisible] = useState<boolean>(false)
  const [defaultVal, setDefaultVal] = useState<InspectionType.ResHandlerPagesList>()

  const {
    InspectionType: { useInspectionHandlerApi },
  } = useApi('Facility')
  const { total, handlerPages, loading, fetchInspectionHandlerPages, createOrUpdateHandlerApi } =
    useInspectionHandlerApi()
  const fetchList = useCallback(() => {
    fetchInspectionHandlerPages({
      ...page,
      bussType: 1,
    })
  }, [fetchInspectionHandlerPages, page])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  const onDetail = (val: InspectionType.ResHandlerPagesList) => {
    setDetailData(val)
    setDetailVisible(true)
  }
  const onEdit = (val: InspectionType.ResHandlerPagesList) => {
    setDefaultVal(val)
    setVisible(true)
  }
  const onCancel = () => {
    setVisible(false)
    form.resetFields()
  }
  const onDetailCancel = useCallback(() => {
    setDetailVisible(false)
    setDetailData(undefined)
  }, [])
  const onFinish = (values: any) => {
    const params = {
      ...values,
      bussType: 1,
      projectName: projectOptions?.filter((item) => item.value === values.projectId)[0]?.label,
      dispatchers: values.delivery.dispatchers,
      dispatcherPosts: values.delivery.dispatcherPosts,
      processeds: values.handler.processeds,
      processedPosts: values.handler.processedPosts,
      closeReviewers: values.close.closeReviewers,
      closeReviewPosts: values.close.closeReviewPosts,
    }
    delete params.delivery
    delete params.handler
    delete params.close
    console.log('编辑流程处理人(巡检管理)', params)
    // return
    createOrUpdateHandlerApi.run(params, () => {
      onCancel()
      fetchList()
    })
  }
  const [columns] = useColumn({
    _columns: [
      {
        key: 'projectName',
        title: '项目名称',
        ellipsis: true,
      },
      {
        key: 'dispatcher',
        title: '公共巡检池派单人',
        ellipsis: true,
        render: (_text: undefined, record: InspectionType.ResHandlerPagesList) => {
          if (!record.dispatcherPostsName && !record.dispatchersName) return null
          if (record.dispatcherPostsName && !record.dispatchersName)
            return `${record.dispatcherPostsName}`
          if (!record.dispatcherPostsName && record.dispatchersName)
            return `${record.dispatchersName}`
          return `${record.dispatcherPostsName},${record.dispatchersName}`
        },
      },
      {
        key: 'processed',
        title: '公共巡检池处理人',
        ellipsis: true,
        render: (_text: undefined, record: InspectionType.ResHandlerPagesList) => {
          if (!record.processedPostsName && !record.processedsName) return null
          if (record.processedPostsName && !record.processedsName)
            return `${record.processedPostsName}`
          if (!record.processedPostsName && record.processedsName) return `${record.processedsName}`
          return `${record.processedPostsName},${record.processedsName}`
        },
      },
      {
        key: 'close',
        title: '关闭审核人',
        ellipsis: true,
        render: (_text: undefined, record: InspectionType.ResHandlerPagesList) => {
          if (!record.closeReviewPostsName && !record.closeReviewersName) return null
          if (record.closeReviewPostsName && !record.closeReviewersName)
            return `${record.closeReviewPostsName}`
          if (!record.closeReviewPostsName && record.closeReviewersName)
            return `${record.closeReviewersName}`
          return `${record.closeReviewPostsName},${record.closeReviewersName}`
        },
      },
    ],
    actions: ['edit', 'detail'],
    onClick: (actionType: string, record: InspectionType.ResHandlerPagesList) => {
      if (actionType === 'edit') onEdit(record)
      if (actionType === 'detail') onDetail(record)
    },
    width: 180,
    fixed: 'right',
    renderCustom: {
      edit: () => <a>设置</a>,
    },
  })
  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button
                  type="primary"
                  icon="add"
                  onClick={() => {
                    setVisible(true)
                    setDefaultVal(undefined)
                  }}
                >
                  新增
                </Button>
              ),
            }}
          />
        }
      />
      <CreateForm
        form={form}
        visible={visible}
        onClose={onCancel}
        onFinish={onFinish}
        defaultVal={defaultVal}
        confirmLoading={createOrUpdateHandlerApi.loading}
      />
      <Detail visible={detailVisible} onClose={onDetailCancel} detailData={detailData} />
      <Table
        columns={columns}
        dataSource={handlerPages}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
    </>
  )
}
export default Handler
