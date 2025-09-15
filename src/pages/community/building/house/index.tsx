/*
 * @Author: linqibin
 * @Date: 2022-05-13 16:53:35
 * @LastEditors: linqibin
 * @LastEditTime: 2022-07-06 14:34:14
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import LayoutWithLeftTree from '@/layouts/withLeftTree'
import LeftList from './leftList'
import { Title, Form, Query, Button, Table, Icon, ButtonSeries } from '@/components'
import { useCallback, useEffect, useMemo, useReducer, useState } from 'react'
import { useApi, useColumn } from '@/hooks'
import { _columns } from './const'
import Detail from '../config/device/detail'
import Edit from './edit'
import Add from './add'
import { Popover } from 'antd'
import './index.less'
import type { DeviceListType } from '@/api/community/building/device'
import type { DetailType } from '../config/device/detail'

const BuildingDeviceHouse: React.FC = () => {
  const { useBuildingDeviceApi } = useApi('BuildingDevice')
  const {
    dispatchAddCollectBuildingDevice,
    dispatchCancelCollectBuildingDevice,
    dispatchDeleteBuildingDevice,
    fetchBuildingDeviceList,
    deviceList,
    total,
    dispatchEditBuildingDevice,
    dispatchAddBuildingDevice,
  } = useBuildingDeviceApi()

  const [showDetail, setShowDetail] = useState(false)
  const [showEdit, setShowEdit] = useState(false)
  const [showAdd, setShowAdd] = useState(false)
  const [projectId, setProjectId] = useState<number>()
  // const [houseId, setHouseId] = useState<number>()
  const [houseName, setHouseName] = useState('')
  const [areaParentName, setAreaParentName] = useState('')
  const [detailData, setDetailData] = useState<DetailType>()
  const [curNode, setCurNode] = useState<any>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [filterForm] = Form.useForm()
  const [editForm] = Form.useForm()

  const [filters, updateFilters] = useReducer(() => {
    return filterForm.getFieldsValue()
  }, {})

  // 获取列表
  const fetchList = useCallback(() => {
    if (!projectId || !houseName || !areaParentName) {
      return
    }
    fetchBuildingDeviceList({
      ...page,
      ...filters,
      projectId,
      houseName,
      areaParentName,
    })
  }, [fetchBuildingDeviceList, filters, houseName, page, areaParentName, projectId])

  // 条件查询
  const handleSearch = useCallback(() => {
    updateFilters()
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  // 监听设备收藏
  const onCollect = useCallback(
    (record: DeviceListType) => {
      if (!projectId) {
        return
      }
      let dispatch = dispatchAddCollectBuildingDevice
      console.log(record)

      if (record.isFocus) {
        dispatch = dispatchCancelCollectBuildingDevice
      }
      dispatch(
        {
          projectId,
          deviceId: record.id,
        },
        updateFilters,
      )
    },
    [dispatchAddCollectBuildingDevice, dispatchCancelCollectBuildingDevice, projectId],
  )
  // 监听删除设备
  const onDelete = useCallback(
    (record: DeviceListType) => {
      dispatchDeleteBuildingDevice(
        {
          id: record.id,
        },
        () => {
          if (page.pageNum > 1 && deviceList.length === 1) {
            setPage((p) => ({ ...p, pageNum: p.pageNum - 1 }))
          } else {
            setPage((p) => ({ ...p }))
          }
        },
      )
    },
    [deviceList.length, dispatchDeleteBuildingDevice, page.pageNum],
  )
  // 监听查看详情
  const onDetail = useCallback((record: DeviceListType) => {
    setShowDetail(true)
    setDetailData({
      deviceId: record.deviceId,
      systemProjectName: record.systemProjectName,
      systemProjectId: record.systemProjectId,
      areaName: record.areaName,
      deviceTypeName: `${record.paramName}/${record.deviceTypeName}`,
      createTime: record.createTime,
      deviceName: record.deviceName,
    })
  }, [])
  // 编辑
  const onEdit = useCallback(
    (record: DeviceListType) => {
      setShowEdit(true)
      editForm.setFieldsValue({
        area: {
          label: record.areaName,
          value: record.areaId,
        },
        areaParent: {
          label: record.areaParentName,
          value: record.areaParentId,
        },
        deviceId: record.deviceId,
        deviceName: record.deviceName,
        // areaParentId: record.areaParentId,
        id: record.id,
        systemProjectId: record.systemProjectId,
      })
    },
    [editForm],
  )
  // 编辑提交
  const onEditSubmit = useCallback(
    (v) => {
      dispatchEditBuildingDevice(v, () => {
        setPage((p) => ({ ...p }))
        setShowEdit(false)
      })
    },
    [dispatchEditBuildingDevice],
  )
  // 表格操作
  const handleTableAction = useCallback(
    (type: string, record: DeviceListType) => {
      console.log(type, record)
      switch (type) {
        case 'collect':
          onCollect(record)
          break
        case 'delete':
          onDelete(record)
          break
        case 'detail':
          onDetail(record)
          break
        case 'edit':
          onEdit(record)
          break
        default:
          break
      }
    },
    [onCollect, onDelete, onDetail, onEdit],
  )
  // 新增
  // const onAdd = useCallback(() => {
  //   if (!curNode || curNode.key === 'all' || curNode.level === 1) {
  //     message.info('请选择设备房')
  //     return
  //   }
  //   setShowAdd(true)
  // }, [curNode])
  // 新增提交
  const onAddSubmit = useCallback(
    (v) => {
      console.log(v, curNode)
      if (!curNode) {
        return
      }
      const params = {
        ...v,
        systemProjectId: curNode.projectId,
        systemProjectName: curNode.projectName,
        areaParentId: curNode.parentId,
        areaParentName: curNode.parentName,
        areaId: curNode.key,
        areaName: curNode.label,
      }
      console.log(params)
      dispatchAddBuildingDevice(params, () => {
        setShowAdd(false)
        setPage((p) => ({ ...p, pageNum: 1 }))
      })
    },
    [curNode, dispatchAddBuildingDevice],
  )
  // 收藏按钮
  const renderCustom = useMemo(() => {
    return {
      collect: (record: DeviceListType) => (
        <Popover
          content={record.isFocus ? '取消关注' : '关注设备'}
          placement="bottom"
          overlayClassName="collect-action-overlay"
        >
          <a>
            <Icon name="collect-fill" color={record.isFocus ? '#FBB735' : '#DBDBDB'} />
          </a>
        </Popover>
      ),
    }
  }, [])

  // 配置表格操作项
  const [columns] = useColumn({
    _columns,
    width: 80,
    actions: ['detail'],
    onClick: handleTableAction,
    renderCustom,
    fixed: 'right',
  })

  // 树节点选择
  const onTreeSelect = useCallback((node, pid) => {
    console.log(node)
    setProjectId(pid)
    setCurNode(node)
    if (!node) {
      // setHouseId(undefined)
      return
    }
    const { isLeaf, label, parentName } = node
    if (!isLeaf) {
      return
    }
    setHouseName(label)
    setAreaParentName(parentName)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [])

  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <LayoutWithLeftTree
      width={260}
      tree={
        <div style={{ paddingTop: 14 }}>
          <LeftList onSelect={onTreeSelect} />
        </div>
      }
    >
      <div>
        <Title nameOnly supplement={['监测设备']}>
          <Form form={filterForm} layoutMode="inline" width="100%">
            <Form.Item name="searchKey">
              <Query placeholder="搜索设备名称" style={{ width: 240 }} />
            </Form.Item>
          </Form>
          {/* <FuncButton
            defaultCode={['add']}
            renderCustom={{
              add: (
                <Button type="primary" onClick={onAdd}>
                  添加监测设备
                </Button>
              ),
            }}
          >
            <Button type="primary" icon="search" onClick={handleSearch}>
              查询
            </Button>
          </FuncButton> */}
          <ButtonSeries>
            <Button type="primary" icon="search" onClick={handleSearch}>
              查询
            </Button>
          </ButtonSeries>
        </Title>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={deviceList}
          total={total}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          scrollX="max-content"
        />
        {/* @ts-ignore */}
        <Detail visible={showDetail} data={detailData} onClose={() => setShowDetail(false)} />
        <Edit
          visible={showEdit}
          form={editForm}
          onCancel={() => setShowEdit(false)}
          onFinish={onEditSubmit}
        />
        <Add
          visible={showAdd}
          projectId={projectId}
          onCancel={() => setShowAdd(false)}
          onFinish={onAddSubmit}
        />
      </div>
    </LayoutWithLeftTree>
  )
}
export default BuildingDeviceHouse
