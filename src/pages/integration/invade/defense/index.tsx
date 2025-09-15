import { Button, ButtonSeries, Form, Modal, NewTitle, Select, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { Input } from 'antd'
import { useEffect, useReducer, useState } from 'react'
import { _columns } from './const'
import Main from '@/layouts/main'

const InvadeDefense: React.FC = () => {
  const { useFetchProjectOptionsApi } = useApi('Common')
  const { fetchProjectOptions, projectOptions } = useFetchProjectOptionsApi()

  useEffect(() => {
    fetchProjectOptions()
  }, [fetchProjectOptions])

  const {
    InvadeAlarm: { useDefenseApi },
  } = useApi('Integration')
  const { getIntrusionDefencePages, total, defencePages, intrusionDefence, loading } = useDefenseApi()

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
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
    onSearch()
  }

  useEffect(() => {
    getIntrusionDefencePages({
      ...queryParams,
      ...page,
    })
  }, [getIntrusionDefencePages, page, queryParams])

  const [modal, contextHolder] = Modal.useModal()

  const onActions = (type: string, record: typeof defencePages[0]) => {
    if (type === 'defence' && record.depRemStatus !== 0) {
      modal.confirm({
        title: `确定要${
          record.depRemStatus === 3 ? '布防' : record.depRemStatus === 4 ? '强制布防' : '撤防'
        }？`,
        centered: true,
        onOk: async () => {
          return await intrusionDefence(
            {
              deviceId: record.deviceId,
              defenceNumber: record.defenceNumber,
              gateModel: record.depRemStatus === 3 ? 1 : record.depRemStatus === 4 ? 5 : 3,
            },
            getQueryParams,
          )
        },
      })
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['defence'],
    fixed: 'right',
    width: 120,
    onClick: onActions,
    renderCustom: {
      defence: (record: typeof defencePages[0]) => {
        if (record.depRemStatus === 0) {
          return <a>-</a>
        } else if (record.depRemStatus === 3) {
          return <a>布防</a>
        } else if (record.depRemStatus === 4) {
          return <a>强制布防</a>
        } else {
          return <a>撤防</a>
        }
      },
    },
  })

  return (
    <Main>
      <NewTitle>
        <Form layoutMode="inline" form={searchForm}>
          <Form.Item name="projectId">
            <Select
              style={{ width: 220 }}
              options={projectOptions}
              placeholder="选择项目名称"
              showSearch
              optionFilterProp="label"
              allowClear
            />
          </Form.Item>
          <Form.Item name="searchKey">
            <Input placeholder="请输入设备名称/编码/设备类型" style={{ width: 240 }} />
          </Form.Item>
          <ButtonSeries>
            <Button type="primary" icon="search" onClick={onSearch}>
              查询
            </Button>
            <Button onClick={onReset}>重置</Button>
          </ButtonSeries>
        </Form>
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={defencePages}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
      />
      {contextHolder}
    </Main>
  )
}
export default InvadeDefense
