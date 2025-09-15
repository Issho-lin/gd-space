import { Form, Table, NewTitle, FuncButton, Button } from '@/components'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useContext, useEffect, useState } from 'react'
import { DefaultValuesContext } from '../index'
import CreateForm from './create'
import type { MaintenanceType } from '@/api/facility'
import Detail from './detail'

const Handler: React.FC = () => {
  const { projectOptions } = useContext(DefaultValuesContext)
  const [form] = Form.useForm()
  const { page, pageNum, pageSize, setPage } = useTable()
  const [visible, setVisible] = useState<boolean>(false)
  const [detailData, setDetailData] = useState<MaintenanceType.ResHandlerPagesList>()
  const [detailVisible, setDetailVisible] = useState<boolean>(false)
  const [defaultVal, setDefaultVal] = useState<MaintenanceType.ResHandlerPagesList>()

  const {
    MaintenanceType: { useMaintenanceHandlerApi },
  } = useApi('Facility')
  const { total, loading, handlerPages, fetchMaintenanceHandlerPages, createOrUpdateHandlerApi } =
    useMaintenanceHandlerApi()
  const fetchList = useCallback(() => {
    fetchMaintenanceHandlerPages({
      ...page,
      bussType: 2,
    })
  }, [fetchMaintenanceHandlerPages, page])
  useEffect(() => {
    fetchList()
  }, [fetchList])
  const onDetail = (val: MaintenanceType.ResHandlerPagesList) => {
    setDetailData(val)
    setDetailVisible(true)
  }
  const onEdit = (val: MaintenanceType.ResHandlerPagesList) => {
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
      bussType: 2,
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
    console.log('编辑流程处理人(保养管理)', params)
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
        title: '公共保养池派单人',
        ellipsis: true,
        render: (_text: undefined, record: MaintenanceType.ResHandlerPagesList) => {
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
        title: '公共保养池处理人',
        ellipsis: true,
        render: (_text: undefined, record: MaintenanceType.ResHandlerPagesList) => {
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
        render: (_text: undefined, record: MaintenanceType.ResHandlerPagesList) => {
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
    onClick: (actionType: string, record: MaintenanceType.ResHandlerPagesList) => {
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
