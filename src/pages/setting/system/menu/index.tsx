/*
 * @Author: linqibin
 * @Date: 2021-11-29 15:05:43
 * @LastEditors: linqibin
 * @LastEditTime: 2025-04-09 09:18:10
 * @Description: 菜单管理
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useState, useCallback } from 'react'
import { useApi, useColumn } from '@/hooks'
// import { useModel } from 'umi'
import {
  Button,
  Table,
  Form,
  LeftLayoutTree,
  Query,
  FuncButton,
  Select,
  NewTitle,
} from '@/components'
import { PLATFORM, PLATFORM_OPTIONS, _columns } from './const'
import OperateForm from './form'
// import { useSubMenuStore } from '@store/menu'
import { Divider, Row } from 'antd'
import LayoutWithFixedLeft from '@/layouts/withFixedLeft'

const Menu: React.FC = () => {
  const [platform, setPlatform] = useState(PLATFORM.WEB)

  const {
    useFetchMenuTreeApi,
    useFetchMenuListApi,
    useDispatchOperateMenuApi,
    useDispatchInvokeMenuApi,
    useFetchMenuDetailApi,
    useAppMenuApi,
  } = useApi('Menu')
  // const { fetchSubResMenu } = useModel('useMenu')
  // const { getSubMenu } = useSubMenuStore()

  const { fetchMenuTree, menuTree } = useFetchMenuTreeApi()
  const { fetchMenuList, menuList, total, loading } = useFetchMenuListApi()
  const { dispatchOperateMenu, confirmLoading } = useDispatchOperateMenuApi()
  const { dispatchInvokeMenu } = useDispatchInvokeMenuApi()
  const { fetchMenuDetail } = useFetchMenuDetailApi()

  const { getAppMenuTree, appMenuTree, addAppMenu } = useAppMenuApi()

  const [parentId, setParentId] = useState<number>()
  const [filters, setFilters] = useState({})
  const [showModal, setShowModal] = useState(false)
  const [actionType, setActionType] = useState(1)
  const [resId, setResId] = useState<number>()
  const [hasChildren, setHasChildren] = useState(true)

  const getMenuTree = useCallback(() => {
    if (platform === PLATFORM.WEB) {
      fetchMenuTree()
    } else {
      getAppMenuTree({ menuClient: platform })
    }
  }, [fetchMenuTree, getAppMenuTree, platform])

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [form] = Form.useForm()
  const [filterForm] = Form.useForm()
  // 获取列表
  const fetchList = useCallback(() => {
    fetchMenuList({
      parentId,
      menuClient: platform,
      ...page,
      ...filters,
    })
  }, [fetchMenuList, parentId, platform, page, filters])
  // 编辑
  const handleEdit = useCallback(
    async (record) => {
      setActionType(0)
      setResId(record.resId)
      const res = await fetchMenuDetail({ resId: record.resId })
      setHasChildren(!!res?.children?.length)
      form.setFieldsValue({
        ...res,
        parentId: record.parentId,
        resName: record.resName,
        sort: record.sort,
        resUrl: record.resUrl,
        resCode: record.resCode,
        operate: res?.operate?.map((item) => item.resCode),
        isAuth: record.isAuth,
      })
      setShowModal(true)
    },
    [fetchMenuDetail, form],
  )
  // 启用/禁用
  const handleInvoke = useCallback(
    (record: { status: number; resId: number }) => {
      dispatchInvokeMenu(
        {
          ...record,
          status: record.status === 1 ? 0 : 1,
        },
        {
          onSuccess: () => {
            fetchList()
          },
        },
      )
    },
    [dispatchInvokeMenu, fetchList],
  )
  // 新增
  const handleAdd = useCallback(() => {
    setActionType(1)
    setHasChildren(false)
    setShowModal(true)
    form.setFieldsValue({
      parentId,
    })
  }, [form, parentId])
  // 操作数据提交
  const onFinish = useCallback(
    (values) => {
      // web新增，或者web/app编辑
      if (platform === PLATFORM.WEB || resId) {
        dispatchOperateMenu(
          {
            ...values,
            resId,
          },
          () => {
            setShowModal(false)
            fetchList()
            getMenuTree()
            // const moduleMap = Cache.get('moduleMap')
            // const path = location.pathname.split('/')[1]
            // const moduleId = moduleMap[`/${path}`]
            // if (moduleId) {
            //   getSubMenu({
            //     parentId: moduleId,
            //   })
            // }
          },
        )
      } else {
        // app 新增
        addAppMenu.run(
          {
            ...values,
            menuClient: platform,
          },
          () => {
            setShowModal(false)
            fetchList()
            getMenuTree()
          },
        )
      }
    },
    [addAppMenu, dispatchOperateMenu, fetchList, getMenuTree, platform, resId],
  )
  // 条件查询
  const onFilterFinish = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [filterForm])
  // 关闭弹窗回调
  const handleModalCancel = useCallback(() => {
    setShowModal(false)
    form.resetFields()
  }, [form])
  // 表格操作
  const handleTableAction = useCallback(
    (type: string, record: { status: number; resId: number }) => {
      switch (type) {
        case 'edit':
          handleEdit(record)
          break
        case 'invoke':
          handleInvoke(record)
          break
        default:
          break
      }
    },
    [handleEdit, handleInvoke],
  )
  // 左侧菜单树选择
  const handleLeftTreeSelect = useCallback((id?: number) => {
    setParentId(id)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])
  // 表格操作栏
  const [columns] = useColumn({
    _columns,
    width: 110,
    actions: ['edit', 'invoke'],
    onClick: handleTableAction,
  })

  useEffect(() => {
    getMenuTree()
  }, [getMenuTree])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  useEffect(() => {
    if (!showModal) {
      form.resetFields()
      setResId(undefined)
    }
  }, [form, showModal])

  const onChangePlatform = (v: any) => {
    setPlatform(v)
    setPage((p) => ({ ...p, pageNum: 1 }))
    setParentId(undefined)
  }

  return (
    <>
      <LayoutWithFixedLeft
        tree={
          <>
            <Row justify="center" style={{ paddingTop: 24 }}>
              <Select
                options={PLATFORM_OPTIONS}
                value={platform}
                onChange={onChangePlatform}
                style={{ width: '90%' }}
              />
            </Row>
            <Divider
              style={{
                marginBottom: 0,
                width: 'calc(100% - 20px)',
                minWidth: 'unset',
                margin: '24px auto 12px',
              }}
            />
            <LeftLayoutTree
              key={platform}
              treeData={platform === PLATFORM.WEB ? menuTree : appMenuTree}
              style={{ paddingTop: 0, height: 'calc(100% - 100px)' }}
              defaultSelected={false}
              onSelect={handleLeftTreeSelect}
            />
          </>
        }
        treeContainerStyle={{ padding: 0 }}
      >
        <>
          <NewTitle renderOperate={<FuncButton code={['add']} onClick={handleAdd} />}>
            <Form form={filterForm} width="100%" layoutMode="inline">
              <Form.Item name="resName">
                <Query placeholder="输入菜单名称" />
              </Form.Item>
            </Form>
            <Button type="primary" icon="search" onClick={onFilterFinish}>
              查询
            </Button>
          </NewTitle>
          <Table
            columns={columns}
            dataSource={menuList}
            current={page.pageNum}
            pageSize={page.pageSize}
            onPageChange={setPage}
            total={total}
            loading={loading}
          />
        </>
      </LayoutWithFixedLeft>

      <OperateForm
        visible={showModal}
        onCancel={handleModalCancel}
        title={actionType ? '新增菜单' : '编辑菜单'}
        form={form}
        onFinish={onFinish}
        menuTree={platform === PLATFORM.WEB ? menuTree : appMenuTree}
        hasChildren={hasChildren}
        confirmLoading={confirmLoading}
        platform={platform as any}
      />
    </>
  )
}
export default Menu
