/*
 * @Author: linqibin
 * @Date: 2024-07-24 15:33:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-06 14:40:05
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import Main from '@/layouts/main'
import { Button, Empty, FuncButton, Icon, NewTitle } from '@components'
import { Card, Col, Form, Row, Spin, Image, Pagination, Modal } from 'antd'
import SearchForm from './search'
import CreateModal, { type FieldType } from './create'
import styles from './index.module.less'
import { useEffect, useReducer, useState } from 'react'
import { useApi } from '@hooks'
import ProjectSelect from '../common/project'
import defaultPoster from '@/assets/img/flowDesign/noFlow.png'
import { useNavigate } from 'react-router-dom'
import { useAuthButtons } from '@/hooks/useColumn'

const PlanLibrary: React.FC = () => {
  const {
    DispatchLibrary: { useLibraryApi },
  } = useApi('Dispatch')
  const {
    getPlanLibraryPages,
    total,
    libList,
    fetchLoading,
    addPlanLibrary,
    addLoading,
    updatePlanLibrary,
    deletePlanLibrary,
  } = useLibraryApi()

  const [searchForm] = Form.useForm()
  const [form] = Form.useForm()

  const [projectId, setProjectId] = useState<number>()
  const [page, setPage] = useState({ pageNum: 1, pageSize: 10 })
  const [showModal, setShowModal] = useState(false)
  const [libId, setLibId] = useState<number>()

  const [queryParams, getQueryParams] = useReducer(() => searchForm.getFieldsValue(), {})

  const onSearch = () => {
    setPage((p) => ({ ...p, pageNum: 1 }))
    getQueryParams()
  }

  useEffect(() => {
    if (!projectId) {
      return
    }
    getPlanLibraryPages({ projectId, ...page, ...queryParams })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [page, projectId, queryParams])

  const onAdd = () => {
    setShowModal(true)
    setLibId(undefined)
  }

  const navigate = useNavigate()

  const onConfig = (record: (typeof libList)[0]) => {
    console.log(record)
    navigate(location.pathname + '/' + record.libId + '?typeCode=EMERGENCY_PLAN')
  }

  const onEdit = (record: (typeof libList)[0]) => {
    console.log(record)
    setShowModal(true)
    setLibId(record.libId)
    form.setFieldsValue({
      libName: record.libName,
      libType: record.libType,
      libDesc: record.libDesc,
    })
  }

  const [modal, contextHolder] = Modal.useModal()
  const onDelete = (record: (typeof libList)[0]) => {
    console.log(record)
    modal.confirm({
      title: `请确认是否删除预案库【${record.libName}】？`,
      centered: true,
      onOk: async () => {
        const res = await deletePlanLibrary({ libId: record.libId })
        if (res !== 200) {
          return
        }
        if (libList.length === 1 && page.pageNum > 1) {
          setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
        } else {
          setPage((p) => ({ ...p }))
        }
      },
    })
  }

  const onFinish = (data: FieldType) => {
    console.log(data)
    if (!projectId) {
      return
    }
    if (libId) {
      updatePlanLibrary({ projectId, libId, ...data }, () => {
        setShowModal(false)
        setPage((p) => ({ ...p }))
      })
      return
    }
    addPlanLibrary({ projectId, ...data }, () => {
      setShowModal(false)
      setPage((p) => ({ ...p, pageNum: 1 }))
    })
  }

  const [actions] = useAuthButtons(['processConfig', 'edit', 'delete'])
  const getActions = (item: (typeof libList)[0]) => {
    return actions.map((act) => {
      switch (act.resCode) {
        case 'processConfig':
          return (
            <a key="config" onClick={() => onConfig(item)}>
              <Icon name="setting" /> 流程配置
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
      <ProjectSelect value={projectId} onChange={setProjectId} />
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={onAdd}>
                  新增预案库
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Spin spinning={fetchLoading}>
        {libList?.length ? (
          <Row gutter={[16, 16]}>
            {libList.map((item) => (
              <Col key={item.libId} span={6}>
                <Card
                  size="small"
                  title={<div className={styles.title}>{item.libName}</div>}
                  bodyStyle={{ height: '180px', textAlign: 'center' }}
                  actions={getActions(item)}
                  className={styles['card-color']}
                >
                  <Image
                    style={{ cursor: 'pointer' }}
                    className={styles['card-image']}
                    height={156}
                    src={item.libImage}
                    fallback={defaultPoster}
                    preview={!!item.libImage}
                  />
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
          pageSize={page.pageSize}
          current={page.pageNum}
          total={total}
          showSizeChanger={true}
          pageSizeOptions={[10, 20, 50]}
          onChange={(p, s) => setPage({ pageNum: p, pageSize: s })}
        />
      </Row>
      <CreateModal
        title={`${libId ? '编辑' : '新增'}预案库`}
        form={form}
        visible={showModal}
        onCancel={() => setShowModal(false)}
        onFinish={onFinish}
        confirmLoading={addLoading}
      />
      {contextHolder}
    </Main>
  )
}
export default PlanLibrary
