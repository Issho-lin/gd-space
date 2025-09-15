/*
 * @Author: linqibin
 * @Date: 2023-06-27 17:05:15
 * @LastEditors: linqibin
 * @LastEditTime: 2023-07-12 16:22:07
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, FuncButton, Icon, NewTitle, Table } from '@/components'
import { useApi, useColumn } from '@/hooks'
import { Row, Tabs, Button } from 'antd'
import { useEffect, useState } from 'react'
import AddCodeRule from './add'
import CodeRuleDetail from './detail'
import { _columns } from './const'
import Main from '@/layouts/main'

const WorkOrderrCode = () => {
  const {
    WorkOrderCodeRule: { useWorkOrderCodeRuleApi },
  } = useApi('Facility')
  const {
    getCodeRulePages,
    total,
    loading,
    codeRulePages,
    addCodeRule,
    updateCodeRule,
    getWorkCodeRule,
    workCodeRule,
  } = useWorkOrderCodeRuleApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getCodeRulePages({ ...page })
  }, [getCodeRulePages, page])

  const [showAdd, setShowAdd] = useState(false)
  const [form] = Form.useForm()

  const [id, setId] = useState<number>()

  const onAdd = () => {
    setId(undefined)
    setShowAdd(true)
  }

  const [showDetail, setShowDetail] = useState(false)

  const onActions = async (type: string, record: typeof codeRulePages[0]) => {
    form.setFieldsValue({ preview: record.preview })
    const res = await getWorkCodeRule({
      projectId: record.projectId,
      workTypeCode: record.workTypeCode,
    })
    if (type === 'edit') {
      setShowAdd(true)
      form.setFieldsValue(res)
      setId(record.id)
    } else {
      setShowDetail(true)
    }
  }

  const [columns] = useColumn({
    _columns,
    actions: ['overview', 'edit'],
    fixed: 'right',
    width: 120,
    onClick: onActions,
  })

  const onFinish = (values: any) => {
    console.log(values)
    if (values.id) {
      updateCodeRule.run(values, () => {
        setPage((p) => ({ ...p }))
        setShowAdd(false)
      })
      return
    }
    addCodeRule.run(values, () => {
      setPage((p) => ({ ...p, pageNum: 1 }))
      setShowAdd(false)
    })
  }

  return (
    <Main>
      {codeRulePages.length === 0 ? (
        <>
          <Tabs>
            <Tabs.TabPane tab="编号配置" key="1" />
          </Tabs>
          <Table
            rowKey="rule"
            columns={[{ key: 'rule', title: '系统默认规则' }]}
            dataSource={[{ rule: '系统默认规则 所有工单：工单类型编号+时间戳' }]}
            pagination={false}
          />
          <Row justify="center" style={{ marginTop: 40 }}>
            <FuncButton
              code={['add']}
              render={{
                add: (
                  <Button type="primary" icon={<Icon name="add" />} size="large" onClick={onAdd}>
                    新增编码规则
                  </Button>
                ),
              }}
            />
          </Row>
        </>
      ) : (
        <>
          <NewTitle renderOperate={<FuncButton code={['add']} onClick={onAdd} />} />
          <Table
            rowKey="id"
            columns={columns}
            dataSource={codeRulePages}
            total={total}
            current={page.pageNum}
            pageSize={page.pageSize}
            onPageChange={setPage}
            loading={loading}
          />
        </>
      )}

      <AddCodeRule
        id={id}
        form={form}
        visible={showAdd}
        onCancel={() => setShowAdd(false)}
        onFinish={onFinish}
        confirmLoading={addCodeRule.loading || updateCodeRule.loading}
      />
      <CodeRuleDetail
        visible={showDetail}
        onClose={() => setShowDetail(false)}
        data={workCodeRule}
      />
    </Main>
  )
}
export default WorkOrderrCode
