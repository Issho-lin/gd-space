/*
 * @Author: linqibin
 * @Date: 2022-04-25 18:45:08
 * @LastEditors: linqibin
 * @LastEditTime: 2022-06-22 11:01:30
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useState } from 'react'
import LayoutWithLeftTree from '@/layouts/withLeftTree'
import LeftList from './leftList'
import { Title, Form, Query, Button, Table, ButtonSeries, Modal } from '@/components'
import { _columns } from './const'
import { useColumn, useApi } from '@/hooks'
import Detail from './detail'
import Bind from './bind'
import Repairs from './repairs'
import type { DeviceListType } from '@/api/community/building/device'

const BuildingDeviceConfig: React.FC = () => {
  const { useBuildingDeviceApi } = useApi('BuildingDevice')
  const {
    dispatchAddBuildingDeviceRepairRecord,
    fetchBuildingDeviceList,
    deviceList,
    total,
    setDeviceList,
    setTotal,
    dispatchReleaseBuildingDevice,
  } = useBuildingDeviceApi()

  const { useProjectDetailApi } = useApi('Project')
  const { fetchProjectDetail } = useProjectDetailApi()

  const [showDetail, setShowDetail] = useState(false)
  const [showBind, setShowBind] = useState(false)
  const [showRepairs, setShowRepairs] = useState(false)
  const [filters, setFilters] = useState({})
  const [projectId, setProjectId] = useState<number>()
  // const [typeId, setTypeId] = useState<number>()
  const [typeName, setTypeName] = useState('')
  const [actionType, setActionType] = useState<'bind' | 'edit'>('bind')
  const [detailData, setDetailData] = useState<any>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [filterForm] = Form.useForm()
  const [bindForm] = Form.useForm()
  const [repairsForm] = Form.useForm()

  // 获取列表
  const fetchList = useCallback(() => {
    if (!projectId || !typeName) {
      return
    }
    fetchBuildingDeviceList({
      ...page,
      ...filters,
      projectId,
      typeName,
    })
  }, [fetchBuildingDeviceList, filters, typeName, page, projectId])

  // 条件查询
  const handleSearch = useCallback(() => {
    const values = filterForm.getFieldsValue()
    setFilters(values)
    setPage((p) => ({ ...p, pageNum: 1 }))
  }, [filterForm])

  // 查看详情
  const onDetail = useCallback((record: DeviceListType) => {
    setShowDetail(true)
    console.log(record)
    setDetailData({
      ...record,
      deviceTypeName: `${record.paramName}/${record.deviceTypeName}`,
    })
  }, [])
  // 编辑
  const onEdit = useCallback(
    (record) => {
      setShowBind(true)
      setActionType('edit')
      bindForm.setFieldsValue({
        ...record,
        gnote: `${record.longitude},${record.latitude}`,
      })
    },
    [bindForm],
  )
  // 绑定
  const onBind = useCallback(
    async (record: DeviceListType) => {
      let lng = record.longitude
      let lat = record.latitude
      const res = await fetchProjectDetail({ projectId: record.systemProjectId })
      if (res) {
        lng = res.longitude
        lat = res.latitude
      }
      setActionType('bind')
      bindForm.setFieldsValue({
        ...record,
        gnote: lng ? lng + ',' + lat : undefined,
      })
      setShowBind(true)
    },
    [bindForm, fetchProjectDetail],
  )

  // 解绑
  const onRelease = useCallback(
    (record: DeviceListType) => {
      Modal.confirm({
        title: '确定对设备进行解绑？',
        onOk: () => {
          dispatchReleaseBuildingDevice(
            {
              deviceId: record.deviceId,
              projectId: record.spaceProjectId,
            },
            fetchList,
          )
        },
      })
    },
    [dispatchReleaseBuildingDevice, fetchList],
  )
  // 报修
  const onRepairs = useCallback(
    (record: DeviceListType) => {
      setShowRepairs(true)
      repairsForm.setFieldsValue({
        projectId: record.systemProjectId,
        projectName: record.systemProjectName,
        deviceId: record.deviceId,
        deviceName: record.deviceName,
        areaName: record.areaName,
      })
    },
    [repairsForm],
  )

  // 表格操作
  const handleTableAction = useCallback(
    (type: string, record: DeviceListType) => {
      console.log(type, record)
      switch (type) {
        case 'detail':
          onDetail(record)
          break
        case 'edit':
          onEdit(record)
          break
        case 'repairs':
          onRepairs(record)
          break
        case 'bind':
          if (record.bindStatus === 1) {
            onRelease(record)
          } else {
            onBind(record)
          }
          break
        default:
          break
      }
    },
    [onBind, onDetail, onEdit, onRelease, onRepairs],
  )
  // 配置表格操作项
  const [columns] = useColumn({
    _columns,
    width: 160,
    actions: ['detail', 'repairs', 'bind'],
    onClick: handleTableAction,
    fixed: 'right',
    // ellipsis: size <= 1440,
  })

  // 树节点选择
  const onTreeSelect = useCallback(
    (node, pid) => {
      if (!node) {
        setDeviceList([])
        setTotal(0)
        return
      }
      const { isLeaf, label } = node
      if (!isLeaf) {
        return
      }
      console.log(node)

      setProjectId(pid)
      // setTypeId(200)
      setTypeName(label)

      setPage((p) => ({ ...p, pageNum: 1 }))
    },
    [setDeviceList, setTotal],
  )

  // 报修提交
  const onRepairsSubmit = useCallback(
    (v) => {
      dispatchAddBuildingDeviceRepairRecord(v, () => {
        setShowRepairs(false)
      })
    },
    [dispatchAddBuildingDeviceRepairRecord],
  )
  // 绑定成功回调
  const onBindSuccess = useCallback(
    (v) => {
      console.log(v)
      setPage((p) => ({ ...p }))
      setShowBind(false)
      if (actionType === 'edit') {
        setDetailData((pre: any) => {
          if (!pre) {
            return pre
          }
          return {
            ...pre,
            spaceName: v.spaceName,
            gnote: v.gnote,
          }
        })
      }
    },
    [actionType],
  )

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
        <Detail
          visible={showDetail}
          data={detailData}
          onClose={() => setShowDetail(false)}
          onEdit={onEdit}
        />
        <Bind
          form={bindForm}
          visible={showBind}
          onCancel={() => setShowBind(false)}
          actionType={actionType}
          title={`设备${actionType === 'bind' ? '绑定' : '编辑'}`}
          onSuccess={onBindSuccess}
        />
        <Repairs
          form={repairsForm}
          visible={showRepairs}
          onCancel={() => setShowRepairs(false)}
          onSubmit={onRepairsSubmit}
        />
      </div>
    </LayoutWithLeftTree>
  )
}
export default BuildingDeviceConfig
