/*
 * @Author: linqibin
 * @Date: 2024-07-24 15:33:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-09 11:44:58
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { Button, Empty, FuncButton, Icon, Modal, NewTitle, Ellipsis } from '@components'
import { Card, Col, Form, Pagination, Row, Spin } from 'antd'
import SearchForm from './search'
import CreateModal, { type FieldType } from './create'
import StartModal from './start'
import styles from './index.module.less'
import { useEffect, useReducer, useState } from 'react'
import { useApi } from '@hooks'
import ProjectSelect from '../common/project'
import type { ReqStartPlan } from '@/api/dispatch/emergency'
import { useAuthButtons } from '@/hooks/useColumn'
import { useNavigate } from 'react-router-dom'

const PlanLibrary: React.FC = () => {
  const {
    DispatchEmergency: { useEmergencyApi },
    DispatchRecord: { useRecordApi },
  } = useApi('Dispatch')
  const {
    getEmergencyPages,
    total,
    fetchLoading,
    emergencyPages,
    addEmergency,
    addLoading,
    updateEmergency,
    updateLoading,
    deleteEmergency,
    checkPlan,
    startPlan,
    startLoading,
  } = useEmergencyApi()

  const { getRecordDetail } = useRecordApi()

  const [projectId, setProjectId] = useState<number>()
  const [projectName, setProjectName] = useState<string>()
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })
  const [reserveId, setReserveId] = useState<number>()

  const [searchForm] = Form.useForm()
  const [createForm] = Form.useForm()
  const [startForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => searchForm.getFieldsValue(), {})

  const onSearch = () => {
    setPage((p) => ({ ...p, pageNum: 1 }))
    getQueryParams()
  }

  useEffect(() => {
    if (!projectId) {
      return
    }
    getEmergencyPages({ projectId, ...page, ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, projectId, queryParams])

  const [showCreate, setShowCreate] = useState(false)

  const onAdd = () => {
    setShowCreate(true)
    setReserveId(undefined)
  }

  const onEdit = (record: (typeof emergencyPages)[0]) => {
    setShowCreate(true)
    setReserveId(record.reserveId)
    createForm.setFieldsValue({
      libId: record.libId,
      reserveName: record.reserveName,
      reserveDesc: record.reserveDesc,
    })
  }

  const [modal, contextHolder] = Modal.useModal()
  const onDelete = (record: (typeof emergencyPages)[0]) => {
    console.log(record)
    modal.confirm({
      title: `请确认是否删除预案【${record.reserveName}】？`,
      centered: true,
      onOk: async () => {
        const code = await deleteEmergency({ reserveId: record.reserveId })
        if (code !== 200) {
          return
        }
        if (emergencyPages.length === 1 && page.pageNum > 1) {
          setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
        } else {
          setPage((p) => ({ ...p }))
        }
      },
    })
  }

  const onCreateFinish = (data: FieldType) => {
    console.log(data)
    if (reserveId) {
      updateEmergency({ reserveId, ...data }, () => {
        setShowCreate(false)
        setPage((p) => ({ ...p }))
      })
      return
    }
    addEmergency(data, () => {
      setShowCreate(false)
      setPage((P) => ({ ...P, pageNum: 1 }))
    })
  }

  const [showStart, setShowStart] = useState(false)

  const navigate = useNavigate()
  const onStart = async (record: (typeof emergencyPages)[0]) => {
    console.log(record)
    setReserveId(record.reserveId)
    const recordId = await checkPlan({ reserveId: record.reserveId })
    if (!recordId) {
      setShowStart(true)
      return
    }
    modal.confirm({
      title: '您有一个预案正在编辑，是否继续',
      centered: true,
      okText: '前往',
      onOk: async () => {
        const res = await getRecordDetail({ recordId, needFlow: false })
        navigate(location.pathname.replace('emergency', 'record') + `/${recordId}`, {
          state: { projectId, projectName, ...res },
        })
      },
    })
  }

  const onFinish = async (data: ReqStartPlan) => {
    const recordId = await startPlan({ ...data, reserveId })
    if (!recordId) return
    const res = await getRecordDetail({ recordId, needFlow: false })
    navigate(location.pathname.replace('emergency', 'record') + `/${recordId}`, {
      state: { projectId, projectName, ...res },
    })
  }

  const [actions] = useAuthButtons(['start', 'edit', 'delete'])
  const getActions = (item: (typeof emergencyPages)[0]) => {
    return actions.map((act) => {
      switch (act.resCode) {
        case 'start':
          return (
            <a key="power" onClick={() => onStart(item)}>
              <Icon name="power" /> 立即启动
            </a>
          )
        case 'edit':
          return (
            <a key="edit" onClick={() => onEdit(item)}>
              <Icon name="edit3" /> 编辑
            </a>
          )
        case 'delete':
          return (
            <a key="delete" onClick={() => onDelete(item)}>
              <Icon name="delete2" /> 删除
            </a>
          )
        default:
          return null
      }
    })
  }

  return (
    <Main>
      <ProjectSelect
        value={projectId}
        onChange={(v, n) => {
          setProjectId(v)
          setProjectName(n)
        }}
      />
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  新增预案
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Spin spinning={fetchLoading}>
        {emergencyPages?.length ? (
          <Row gutter={[16, 16]}>
            {emergencyPages.map((item) => (
              <Col span={6} key={item.reserveId}>
                <Card
                  size="small"
                  title={<Ellipsis>{item.reserveName}</Ellipsis>}
                  bodyStyle={{ height: '180px', textAlign: 'center' }}
                  actions={getActions(item)}
                  className={styles['card-color']}
                >
                  <Row justify="center" align="middle" style={{ height: 156 }}>
                    {item.reserveDesc}
                  </Row>
                </Card>
              </Col>
            ))}
          </Row>
        ) : (
          <Row style={{ height: '40vh' }}>
            <Empty />
          </Row>
        )}
      </Spin>
      <Row justify={'end'} style={{ marginTop: '20px' }}>
        <Pagination
          showTotal={(t) => `共 ${t} 个`}
          defaultCurrent={1}
          defaultPageSize={10}
          pageSize={page.pageSize}
          current={page.pageNum}
          total={total}
          showSizeChanger={true}
          pageSizeOptions={[10, 20, 50]}
          onChange={(p, s) => setPage({ pageNum: p, pageSize: s })}
        />
      </Row>
      <CreateModal
        title={`${reserveId ? '编辑' : '新增'}预案`}
        form={createForm}
        visible={showCreate}
        onCancel={() => setShowCreate(false)}
        projectId={projectId}
        onFinish={onCreateFinish}
        confirmLoading={addLoading || updateLoading}
      />
      <StartModal
        form={startForm}
        visible={showStart}
        onCancel={() => setShowStart(false)}
        projectId={projectId}
        onFinish={onFinish}
        confirmLoading={startLoading}
      />
      {contextHolder}
    </Main>
  )
}
export default PlanLibrary
