import Main from '@/layouts/main'
import {
  Button,
  ButtonSeries,
  Form,
  FuncButton,
  Icon,
  NewTitle,
  SelectWithCache,
  Table,
} from '@components'
import { useApi, useColumn } from '@hooks'
import { Divider, Input, Row, Space, Switch, Tooltip } from 'antd'
import Create from './create'
import { useEffect, useReducer, useState } from 'react'
import { initCodes } from './const'

const PassengerFlowConfig: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [projectId, setProjectId] = useState<number>()
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })

  const [searchForm] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer(() => searchForm.getFieldsValue(), {})

  const {
    Flow: { useParamsConfigApi },
  } = useApi('Integration')
  const {
    getPassengerConfigPages,
    loading,
    total,
    configPages,
    dispatchDeletePassengerConfig,
    dispatchAddPassengerConfig,
    dispatchUpdatePassengerConfig,
  } = useParamsConfigApi()

  useEffect(() => {
    if (!projectId) return
    getPassengerConfigPages({
      projectId,
      ...page,
      ...queryParams,
    })
  }, [getPassengerConfigPages, page, projectId, queryParams])

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }

  const onReset = () => {
    searchForm.resetFields()
    onSearch()
  }

  const [showAdd, setShowAdd] = useState(false)
  const [form] = Form.useForm()

  const [id, setId] = useState<number>()
  const [statisticalIndicatorCode, setStatisticalIndicatorCode] = useState<string>()

  const onAdd = () => {
    setShowAdd(true)
    setId(undefined)
    setStatisticalIndicatorCode(undefined)
  }

  const onEdit = (record: (typeof configPages)[0]) => {
    console.log(record)
    setId(record.id)
    setStatisticalIndicatorCode(record.statisticalIndicatorCode)
    setShowAdd(true)
    form.setFieldsValue({
      statisticalIndicatorName: record.statisticalIndicatorName,
      showStatus: !!record.showStatus,
      sort: record.sort,
      deviceList: record.deviceList,
    })
  }

  const onDelete = async (record: (typeof configPages)[0]) => {
    if (!projectId) return
    return await dispatchDeletePassengerConfig.runAsync(
      {
        projectId,
        id: record.id,
      },
      () => {
        if (page.pageNum > 1 && configPages.length === 1) {
          setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
        } else {
          setPage((p) => ({ ...p }))
        }
      },
    )
  }

  const onActions = (type: string, record: (typeof configPages)[0]) => {
    if (type === 'edit') {
      onEdit(record)
    } else if (type === 'delete') {
      onDelete(record)
    }
  }

  const onSwitch = (record: (typeof configPages)[0]) => {
    console.log(record)
    if (!projectId) return
    const projectName = projectOptions.find((item) => item.value === projectId)?.label as string
    dispatchUpdatePassengerConfig.run(
      {
        id: record.id,
        projectId,
        projectName,
        statisticalIndicatorName: record.statisticalIndicatorName,
        deviceList: record.deviceList,
        sort: record.sort,
        showStatus: +!record.showStatus,
      },
      () => {
        setPage((p) => ({ ...p }))
      },
    )
  }

  const [columns] = useColumn({
    _columns: [
      {
        key: 'statisticalIndicatorName',
        title: (
          <Space>
            统计指标{' '}
            <Tooltip title="统计指标数值为所有统计设备之和">
              <span>
                <Icon name="alarms" color="#faad14" />
              </span>
            </Tooltip>
          </Space>
        ),
      },
      {
        key: 'deviceName',
        title: '统计设备',
        ellipsis: true,
      },
      {
        key: 'showStatus',
        title: '运行显示',
        render: (v: number, record: (typeof configPages)[0]) => (
          <Switch value={!!v} onChange={() => onSwitch(record)} />
        ),
      },
      {
        key: 'sort',
        title: '排序',
      },
      {
        key: 'createTime',
        title: '添加时间',
      },
    ],
    actions: ['edit', 'delete'],
    onClick: onActions,
    fixed: 'right',
    width: 120,
    disabled: (type: string, record: (typeof configPages)[0]) => {
      return type === 'delete' && initCodes.has(record.statisticalIndicatorCode)
    },
  })

  const onFinish = (values: any) => {
    if (!projectId) return
    const projectName = projectOptions.find((item) => item.value === projectId)?.label
    const params = { ...values, projectId, projectName, id }
    if (!id) {
      dispatchAddPassengerConfig.run(params, () => {
        setPage((p) => ({ ...p, pageNum: 1 }))
        setShowAdd(false)
      })
    } else {
      dispatchUpdatePassengerConfig.run(params, () => {
        setPage((p) => ({ ...p }))
        setShowAdd(false)
      })
    }
  }
  return (
    <Main>
      <Row>
        <SelectWithCache
          options={projectOptions}
          initValue
          value={projectId}
          onChange={setProjectId}
        />
      </Row>
      <Divider style={{ marginBottom: 0 }} />
      <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />}>
        <Form form={searchForm} layoutMode="inline">
          <Form.Item name="searchKey">
            <Input placeholder="输入统计指标搜索" style={{ width: 260 }} autoComplete="off" />
          </Form.Item>
          <ButtonSeries>
            <Button type="primary" icon="search" onClick={onSearch}>
              搜索
            </Button>
            <Button icon="search" onClick={onReset}>
              重置
            </Button>
          </ButtonSeries>
        </Form>
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={configPages}
        loading={loading || dispatchUpdatePassengerConfig.loading}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
      <Create
        title={!id ? '新增' : '编辑'}
        form={form}
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        projectId={projectId}
        onFinish={onFinish}
        code={statisticalIndicatorCode}
        confirmLoading={dispatchAddPassengerConfig.loading || dispatchUpdatePassengerConfig.loading}
      />
    </Main>
  )
}
export default PassengerFlowConfig
