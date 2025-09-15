/*
 * @Author: linqibin
 * @Date: 2023-06-13 09:51:33
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 09:00:19
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, Icon, Modal, NewTitle, Table } from '@/components'
import { Input, Tabs } from 'antd'
import { useEffect, useReducer, useState } from 'react'
import { useApi, useColumn, useFilters } from '@/hooks'
// import { history } from 'umi'
import SearchForm from './search'
import { _columns, ApprovalStatusOptions, ApprovalStatusMap } from './const'
import { AuditStatusTd } from './status'
import { useNavigate } from 'react-router-dom'
import Main from '@/layouts/main'

const Approval: React.FC = () => {
  const {
    AssetApproval: { useAssetApprovalApi },
  } = useApi('Facility')
  const {
    getApprovalNodes,
    approvalNodes,
    getApprovalPage,
    total,
    approvalPages,
    loading,
    dispatchLoading,
    dispatchAssetApproval,
  } = useAssetApprovalApi()

  useEffect(() => {
    getApprovalNodes()
  }, [getApprovalNodes])

  const navigate = useNavigate()

  const [active, setActive] = useState('1')

  useEffect(() => {
    if (!approvalNodes.length) return
    setActive(`${approvalNodes[0].id}`)
  }, [approvalNodes])

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])

  const [status, setStatus] = useState()

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})
  // 分页参数
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getApprovalPage({
      approvalId: +active,
      approvalStatus: status === -1 ? undefined : status,
      ...queryParams,
      ...page,
    })
  }, [active, getApprovalPage, page, queryParams, status])

  const [filterColumn] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'approvalEmpStatus',
        title: '审批状态',
        filters: ApprovalStatusOptions,
        filterVal: status,
        onFilter: setStatus,
        render: (v: number) => {
          return <AuditStatusTd status={v}>{ApprovalStatusMap.get(v)}</AuditStatusTd>
        },
      },
    ],
  })

  const [showReason, setShowReason] = useState(false)
  const [curId, setCurId] = useState<string>()

  const [modal, contextHolder] = Modal.useModal()
  const onApproval = (ids: string, count = 1) => {
    const _modal = modal.confirm({
      title: `您已选中待审批记录共${count}条，请谨慎处理。`,
      okText: '通过',
      cancelText: '不通过',
      centered: true,
      closeIcon: (
        <Icon
          name="close"
          onClick={(e) => {
            e.stopPropagation()
            _modal.destroy()
          }}
        />
      ),
      onOk: async () => {
        console.log('通过', ids)
        return await dispatchAssetApproval(
          {
            ids,
            approvalStatus: 2,
          },
          getQueryParams,
        )
      },
      onCancel: () => {
        setShowReason(true)
        setCurId(ids)
      },
    })
  }

  // 批量审批
  const onBatchApproval = () => {
    if (!selectedKeys.length) return
    const count = selectedKeys.length
    const ids = selectedKeys.join(',')
    onApproval(ids, count)
  }

  const onActions = (type: string, record: typeof approvalPages[0]) => {
    if (type === 'approve') {
      onApproval(`${record.id}`)
    } else if (type === 'detail') {
      const approvalNodeCode = approvalNodes.find((item) => item.id === +active)?.approvalCode
      navigate(
        location.pathname +
          `/1?approvalCode=${record.approvalCode}&approvalNodeCode=${approvalNodeCode}&bussId=${record.bussId}&nodeType=${record.nodeType}`,
      )
    }
  }

  const [columns] = useColumn({
    _columns: filterColumn,
    actions: ['approve', 'detail'],
    fixed: 'right',
    width: 140,
    onClick: onActions,
    disabled: (type: string, record: typeof approvalPages[0]) => {
      return record.approvalStatus !== 1 && type === 'approve'
    },
  })

  // 搜索
  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  // 重置
  const onReset = () => {
    searchForm.resetFields()
    getQueryParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  // 不通过原因表单
  const [reasonForm] = Form.useForm()

  const onSubmitReason = (values: any) => {
    console.log(values)
    if (!curId) return
    dispatchAssetApproval(
      {
        ids: curId,
        approvalStatus: 3,
        ...values,
      },
      () => {
        setShowReason(false)
        getQueryParams()
      },
    )
  }

  useEffect(() => {
    if (!showReason) {
      reasonForm.resetFields()
      setCurId(undefined)
    }
  }, [reasonForm, showReason])

  const onTabChange = (e: string) => {
    setActive(e)
    setPage(p => ({ ...p, pageNum: 1 }))
  }

  return (
    <Main>
      <Tabs activeKey={active} onChange={onTabChange}>
        {approvalNodes.map((item) => (
          <Tabs.TabPane tab={item.approvalFlow} key={`${item.id}`} />
        ))}
      </Tabs>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['approve', 'processConfig']}
            render={{
              approve: (
                <Button type="primary" onClick={onBatchApproval} disabled={!selectedKeys.length}>
                  批量审批
                </Button>
              ),
              processConfig:
                active !== '1' ? (
                  <Button type="primary" onClick={() => navigate('/facilities/asset/examine')}>
                    流程配置
                  </Button>
                ) : (
                  <></>
                ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={approvalPages}
        // onSelect={setSelectedKeys}
        // selectedRowKeys={selectedKeys}
        total={total}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        loading={loading}
        rowSelection={{
          selectedRowKeys: selectedKeys,
          onChange: setSelectedKeys,
          getCheckboxProps: (record) => ({
            disabled: record.approvalStatus !== 1,
          }),
        }}
      />
      <Modal
        open={showReason}
        onCancel={() => setShowReason(false)}
        title="不通过"
        onOk={() => reasonForm.submit()}
        confirmLoading={dispatchLoading}
      >
        <Form
          form={reasonForm}
          layoutMode="vertical"
          style={{ padding: '0 20px' }}
          layout={{ labelCol: { span: 4 }, wrapperCol: { span: 24 } }}
          onFinish={onSubmitReason}
        >
          <Form.Item label="备注" name="addRemarks" rules={[{ required: true }]}>
            <Input.TextArea rows={6} />
          </Form.Item>
        </Form>
      </Modal>
      {contextHolder}
    </Main>
  )
}
export default Approval
