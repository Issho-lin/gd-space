import styles from '../common.module.less'
import MainWithCard from '@/layouts/withCard'
import { Back, Button, Form, Table } from '@/components'
import { useApi, useColumn, useTable } from '@hooks'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { Input, message, Modal, Row } from 'antd'
import CreateForm from './create'
import { EnergyGraph } from '@/api/energy'
import dayjs from 'dayjs'
import { EnergyGroup } from '@/api/energy'
import ModelDrawer from './drawer'
const Grouping: React.FC = () => {
  const location = useLocation()
  const [modal, contextHolder] = Modal.useModal()
  const [messageApi, messageContextHolder] = message.useMessage()

  const { useModelGroupApi } = useApi('EnergyGroup')
  const {
    total,
    pageData,
    queryModelGroupApi,
    updateModelGroupApi,
    createModelGroupApi,
    deleteModelGroupApi,
  } = useModelGroupApi()

  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const fetchList = useCallback(() => {
    const params = {
      projectId: location.state.projectId,
      ...filters,
      ...page,
    }
    queryModelGroupApi.run(params)
  }, [location, filters, page])

  const onSearch = useCallback(() => {
    updateFilters()
    setPage({ pageNum: 1 })
  }, [setPage, updateFilters])

  const onReset = () => {
    filterForm.resetFields()
    updateFilters()
  }

  const [id, setId] = useState<number>()
  const [initList, setInitList] = useState<EnergyGraph.ResEnergyModelList[]>([])
  const [visible, setVisible] = useState<boolean>(false)
  const [createForm] = Form.useForm()

  const onCancel = () => {
    setVisible(false)
    createForm.resetFields()
    setInitList([])
    setId(undefined)
  }
  const onFinish = useCallback(
    (values: any) => {
      if (id !== undefined) {
        updateModelGroupApi.run({ id, ...values }, () => {
          onCancel()
          updateFilters()
        })
      } else {
        createModelGroupApi.run(values, () => {
          onCancel()
          updateFilters()
        })
      }
    },
    [id],
  )

  const [ids, setIds] = useState<React.Key[]>([])

  const onDelete = useCallback(() => {
    if (!ids.length) {
      messageApi.warning('请选中分组')
    } else {
      modal.confirm({
        title: `批量删除分组后，分组将不存在，模型不会受到影响是否删除？`,
        centered: true,
        onOk: () => {
          deleteModelGroupApi.run({ groupIds: ids as number[] }, () => {
            setIds([])
            setPage({ pageNum: 1 })
          })
        },
      })
    }
  }, [ids])
  const handleAction = (type: string, record: any) => {
    switch (type) {
      case 'edit':
        setId(record.id)
        createForm.setFieldValue('groupName', record.groupName)
        setInitList(record.modelList)
        setVisible(true)
        break
      case 'delete':
        deleteModelGroupApi.run({ groupIds: [record.id] }, () => {
          setIds([])
          setPage({ pageNum: 1 })
        })
        break

      default:
        break
    }
  }

  const [drawerVisible, setDrawerVisible] = useState<boolean>(false)
  const [groupId, setGroupId] = useState<number>()
  const groupItem = useMemo(() => {
    return pageData.find((item) => item.id === groupId)
  }, [groupId, pageData])

  const [columns] = useColumn({
    onClick: handleAction,
    _columns: [
      {
        key: 'groupName',
        title: '分组名称',
      },
      {
        key: 'groupCode',
        title: '分组编号',
      },
      {
        key: 'modelCount',
        title: '关联模型数',
        render: (v: number, record: EnergyGroup.ResModelGroupPageData) => (
          <Button
            type="link"
            onClick={() => {
              setGroupId(record.id)
              setDrawerVisible(true)
            }}
          >
            {v}
          </Button>
        ),
      },
      {
        key: 'updateTime',
        title: '更新时间',
        render: (t: number) => (t ? dayjs(t).format('YYYY-MM-DD HH:mm:ss') : '--'),
      },
      {
        key: 'modifierName',
        title: '更新人',
      },
    ],
    actions: ['edit', 'delete'],
    fixed: 'right',
    width: 120,
  })

  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <MainWithCard
      noGap
      card={
        <div className={styles.tool}>
          <Back dir="rtl" text="分组" />
        </div>
      }
      mainClassName={styles.main}
    >
      <Row justify="space-between" style={{ marginBottom: 20 }}>
        <Button.Group>
          <Button type="primary" icon="delete" onClick={onDelete}>
            批量删除
          </Button>
          <Button type="primary" icon="add" onClick={() => setVisible(true)}>
            新增
          </Button>
        </Button.Group>
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="searchKey">
            <Input placeholder="请输入分组名称" style={{ width: 220 }} autoComplete="off" />
          </Form.Item>
          <Button type="primary" icon="search" onClick={onSearch}>
            查询
          </Button>
          <Button onClick={onReset}>重置</Button>
        </Form>
      </Row>
      <Table
        rowKey="id"
        order
        dataSource={pageData}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        columns={columns}
        rowSelection={{
          type: 'checkbox',
          selectedRowKeys: ids,
          onChange: (keys: React.Key[]) => {
            setIds(keys)
          },
        }}
      />
      <CreateForm
        id={id}
        visible={visible}
        form={createForm}
        onCancel={onCancel}
        onFinish={onFinish}
        initCheckedList={initList}
      />
      <ModelDrawer
        visible={drawerVisible}
        onClose={() => setDrawerVisible(false)}
        groupName={groupItem?.groupName}
        list={groupItem?.modelList}
        projectId={location.state.projectId}
      />
      {contextHolder}
      {messageContextHolder}
    </MainWithCard>
  )
}
export default Grouping
