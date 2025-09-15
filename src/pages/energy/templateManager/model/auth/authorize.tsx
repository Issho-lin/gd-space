import styles from '../common.module.less'
import MainWithCard from '@/layouts/withCard'
import { EnergyGroup } from '@/api/energy'
import { Back, Form, FuncButton, Table } from '@/components'
import { useCallback, useState, useEffect } from 'react'
import { Button, Modal, Row, Switch, Tooltip } from 'antd'
import FilterForm from './filter'
import { QuestionCircleOutlined } from '@ant-design/icons'
import { useApi, useColumn, useTable } from '@hooks'
import CreateForm, { selectedList } from './create'
import { useLocation } from 'react-router-dom'
import { EnergyGraph } from '@/api/energy'
const Grouping: React.FC = () => {
  const [modal, contextHolder] = Modal.useModal()

  const location = useLocation()
  const { useModelAuthApi } = useApi('EnergyGroup')
  const {
    queryModelAuthPageApi,
    total,
    pageData,
    createModelAuthApi,
    updateModelAuthApi,
    changeModelAuthApi,
    queryModelAuthStateApi,
    cancelModelAuthApi,
  } = useModelAuthApi()

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const fetchList = useCallback(() => {
    queryModelAuthPageApi.run({
      ...filters,
      ...page,
      projectId: location.state.projectId,
    })
  }, [filters, page, location])

  const onReset = useCallback(() => {
    filterForm.resetFields()
    updateFilters()
  }, [filterForm])

  const [createForm] = Form.useForm()
  const [visible, setVisible] = useState(false)
  const [editId, setEditId] = useState<number>()

  const onCancel = () => {
    createForm.resetFields()
    setInitList([])
    setInitPerson([])
    setEditId(undefined)
    setVisible(false)
  }
  const onFinish = useCallback(
    (values: any) => {
      if (editId === undefined) {
        createModelAuthApi.run(values, () => {
          setPage({ pageNum: 1 })
          onCancel()
        })
      } else {
        updateModelAuthApi.run(
          {
            authorizeId: editId,
            modelIds: values.modelIds,
          },
          () => {
            setPage({ pageNum: 1 })
            onCancel()
          },
        )
      }
    },
    [editId],
  )

  const [isOpen, setIsOpen] = useState(false)
  const [initList, setInitList] = useState<EnergyGraph.ResEnergyModelList[]>([])
  const [initPerson, setInitPerson] = useState<selectedList[]>([])

  const onChange = useCallback(
    (b: boolean) => {
      const params = {
        projectId: location.state.projectId,
        authorizeStatus: +b,
      }
      const onSuccess = () => {
        setIsOpen(b)
      }
      changeModelAuthApi.run(params, onSuccess)
    },
    [location],
  )

  const onAction = (type: string, record: any) => {
    if (type === 'edit') {
      setEditId(record.id)
      setVisible(true)
      setInitPerson([
        {
          userName: record.employeeName,
          userId: record.employeeId,
          userCode: record.employeeCode,
          type: record.userType === 2 ? 'role' : 'employee',
          id: record.userType === 2 ? record.postId : record.userId,
        },
      ])
      setInitList(record.modelList)
    }
    if (type === 'delete') {
      if (record.authorizeStatus) {
        // 取消授权
        modal.confirm({
          title: `取消授权后，${record.employeeName}将不会拥有任何能耗模型权限，是否取消？`,
          centered: true,
          onOk: () => {
            cancelModelAuthApi.run(
              { authorizeId: record.id, authorizeStatus: 1 ^ record.authorizeStatus },
              () => {
                setPage({ pageNum: 1 })
                fetchState()
              },
            )
          },
        })
      } else {
        // 开启授权
        cancelModelAuthApi.run(
          { authorizeId: record.id, authorizeStatus: 1 ^ record.authorizeStatus },
          () => {
            setPage({ pageNum: 1 })
            fetchState()
          },
        )
      }
    }
  }
  const [columns] = useColumn({
    _columns: [
      {
        key: 'employeeName',
        title: '用户名称',
      },
      {
        key: 'modelCount',
        title: '已授权模型',
      },
    ],
    actions: ['edit', 'delete'],
    onClick: onAction,
    fixed: 'right',
    width: 200,
    renderCustom: {
      edit: () => <Button type="link">编辑授权</Button>,
      delete: (record: EnergyGroup.ResModelAuthList) => (
        <Button type="link">{record.authorizeStatus ? '取消授权' : '开启授权'}</Button>
      ),
    },
  })
  useEffect(() => {
    fetchList()
  }, [fetchList])

  const fetchState = useCallback(() => {
    queryModelAuthStateApi.run({ projectId: location.state.projectId }, (v) => setIsOpen(!!v))
  }, [location])
  useEffect(() => {
    fetchState()
  }, [fetchState])

  return (
    <MainWithCard
      noGap
      card={
        <div className={styles.tool}>
          <Back dir="rtl" text="模型授权" />
        </div>
      }
      mainClassName={styles.main}
    >
      <Row justify="space-between" align="middle" style={{ marginBottom: 20 }}>
        <div className={styles.right}>
          <span className={styles.des}>{isOpen ? '已开启' : '未开启'}</span>
          <Tooltip
            className={styles.tip}
            title="启用或禁用能耗模型鉴权。鉴权开启时，用户只能查看已授权的模型及与之相关联的信息；当鉴权功能关闭时，系统将不会对用户进行任何模型相关权限控制。"
          >
            <QuestionCircleOutlined />
          </Tooltip>
          <Switch onChange={onChange} style={{ marginRight: 20 }} value={isOpen} />
          <FuncButton code={['auth']} onClick={() => setVisible(true)} />
        </div>
        <FilterForm form={filterForm} onSearch={updateFilters} onReset={onReset} />
      </Row>
      <Table
        order
        rowKey="id"
        loading={queryModelAuthPageApi.loading}
        dataSource={pageData}
        columns={columns}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
      />
      <CreateForm
        editId={editId}
        form={createForm}
        visible={visible}
        onCancel={onCancel}
        onFinish={onFinish}
        initCheckedList={initList}
        initPerson={initPerson}
      />
      {contextHolder}
    </MainWithCard>
  )
}
export default Grouping
