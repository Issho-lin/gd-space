/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:31:10
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-01 11:17:44
 * @Description: 集成系统-回路管理
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import { Checkbox, Input, message, Select, Switch } from 'antd'
import { Button, ButtonSeries, Form, FuncButton, Modal, NewTitle, Table } from '@/components'
import { _columns, DEVICE_STATUS_OPTIONS, RUN_STATUS_OPTIONS } from './const'
import { useApi, useColumn, useTable } from '@/hooks'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import LoopGroupTree from './tree'
import Progress from './progress'
import './index.less'
import type { GroupTreeType } from '@/hooks/useApi/integration/lighting'
import type { LoopListType } from '@/api/integration/lighting'

const LightingManage: React.FC = () => {
  const {
    Lighting: { useLightLoopApi, useLightCtrlProgressApi },
  } = useApi('Integration')
  const {
    fetchLightLoopList,
    loopList,
    total,
    dispatchLightSwitch,
    dispatchLightBatchSwitch,
    allKeys,
    loading,
    batchLoading,
    switchLoading
  } = useLightLoopApi()

  const { getProcessRateInfo, progressInfo, cancelLightControl } = useLightCtrlProgressApi()

  const [searchForm] = Form.useForm()

  const { pageNum, pageSize, setPage, page, updateFilters, filters } = useTable(searchForm)

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])
  const [projectId, setProjectId] = useState<number>()
  const [loopGroupId, setLoopGroupId] = useState<number>()

  const [showProgress, setShowProgress] = useState(false)

  const timer = useRef(0)

  const onSearch = () => {
    setPage({ pageNum: 1 })
    updateFilters()
  }

  const onReset = () => {
    searchForm.resetFields()
    onSearch()
  }

  useEffect(() => {
    setSelectedKeys([])
  }, [filters?.searchKey, filters?.runStatus])

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchLightLoopList({
      ...page,
      projectId,
      loopGroupId,
      ...filters,
    })
  }, [fetchLightLoopList, page, projectId, loopGroupId, filters])

  const getCtrlProgress = useCallback(async () => {
    if (projectId) {
      if (timer.current) {
        clearInterval(timer.current)
        timer.current = 0
      }
      const res = await getProcessRateInfo({ projectId })
      if (res) setShowProgress(true)
      if (res && res.processCount !== res.totalCount) {
        timer.current = window.setInterval(async () => {
          const rst = await getProcessRateInfo({ projectId })
          if (!rst || rst.processCount === res.totalCount) {
            clearInterval(timer.current)
            timer.current = 0
            setPage((p) => ({ ...p }))
          }
        }, 2000)
      } else {
        setPage((p) => ({ ...p }))
      }
    }
  }, [getProcessRateInfo, projectId, setPage])

  useEffect(() => {
    getCtrlProgress()
  }, [getCtrlProgress])

  const disabledCtrl = useMemo(() => {
    return progressInfo && progressInfo.processCount !== progressInfo.totalCount
  }, [progressInfo])


  const onSwitch = useCallback(
    (status: number, record: LoopListType) => {
      dispatchLightSwitch(
        {
          loopId: record.id,
          status,
        },
        () => {
          setPage((p) => ({ ...p }))
          getCtrlProgress()
        },
      )
    },
    [dispatchLightSwitch, getCtrlProgress, setPage],
  )

  const [columns] = useColumn({
    _columns,
    actions: ['switch'],
    fixed: 'right',
    width: 120,
    renderCustom: {
      switch: (record: LoopListType) => {
        return (
          <Switch
            checkedChildren="开"
            unCheckedChildren="关"
            checked={!!record.status}
            disabled={disabledCtrl}
            onChange={(v) => {
              onSwitch(+v, record)
            }}
          />
        )
      },
    },
  })

  const onTreeSelect = useCallback(
    (node: GroupTreeType) => {
      setPage({ pageNum: 1 })
      setProjectId(node.projectId)
      setSelectedKeys([])
      if (node.dataType === 'project') {
        setLoopGroupId(undefined)
      } else {
        setLoopGroupId(node.dataId)
      }
    },
    [setPage],
  )

  const [batchStatus, setBatchStatus] = useState<number>()

  const onBatchSwitch = (status: number) => {
    if (!selectedKeys.length) {
      message.info(`请勾选要${status === 1 ? '打开' : '关闭'}的回路`)
      return
    }
    setBatchStatus(status)
    dispatchLightBatchSwitch(
      {
        // @ts-ignore
        loopIdList: selectedKeys,
        status,
      },
      () => {
        setPage((p) => ({ ...p }))
        getCtrlProgress()
      },
    )
  }

  const [indeterminate, setIndeterminate] = useState(false)
  const [checkAll, setCheckAll] = useState(false)

  const onCheckAllChange = useCallback(
    ({ target }) => {
      const { checked } = target
      if (checked) {
        setSelectedKeys(allKeys)
      } else {
        setSelectedKeys([])
      }
    },
    [allKeys],
  )

  useEffect(() => {
    if (allKeys.length > 0) {
      setIndeterminate(!!selectedKeys.length && selectedKeys.length < allKeys.length)
      setCheckAll(selectedKeys.length === allKeys.length)
    } else {
      setIndeterminate(false)
      setCheckAll(false)
    }
  }, [allKeys.length, selectedKeys.length])

  const [modal, contextHolder] = Modal.useModal()

  const onCancelCtrl = () => {
    if (progressInfo && progressInfo.processCount === progressInfo.totalCount) {
      setShowProgress(false)
      return
    }
    if (!projectId) return
    modal.confirm({
      title: '您有未完成的处理，确定取消？',
      centered: true,
      onOk: () => {
        cancelLightControl({ projectId }, () => {
          getCtrlProgress()
          setPage((p) => ({ ...p }))
          setShowProgress(false)
        })
      },
    })
  }

  return (
    <MainWithFixedLeft tree={<LoopGroupTree onSelect={onTreeSelect} />}>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['batchSwitch']}
            render={{
              batchSwitch: (
                <Button.Group>
                  <Button disabled={disabledCtrl} type="primary" onClick={() => onBatchSwitch(1)} loading={batchStatus === 1 && batchLoading}>
                    一键全开
                  </Button>
                  <Button disabled={disabledCtrl} onClick={() => onBatchSwitch(0)} loading={batchStatus === 0 && batchLoading}>
                    一键全关
                  </Button>
                </Button.Group>
              ),
            }}
          />
        }
      >
        <Form layoutMode="inline" form={searchForm}>
          <Form.Item name="searchKey">
            <Input placeholder="请输入回路名称查询" style={{ width: 180 }} autoComplete="off" />
          </Form.Item>
          <Form.Item name="runStatus">
            <Select
              placeholder="请选择开关状态"
              options={RUN_STATUS_OPTIONS}
              style={{ width: 180 }}
              allowClear
            />
          </Form.Item>
          <Form.Item name="deviceStatus">
            <Select
              placeholder="请选择在离线状态"
              options={DEVICE_STATUS_OPTIONS}
              style={{ width: 180 }}
              allowClear
            />
          </Form.Item>
          <ButtonSeries>
            <Button type="primary" icon="search" onClick={onSearch}>
              查询
            </Button>
            <Button onClick={onReset}>重置</Button>
          </ButtonSeries>
        </Form>
      </NewTitle>
      <div className="table_check_box_container">
        <Checkbox
          indeterminate={indeterminate}
          checked={checkAll}
          onChange={onCheckAllChange}
          className="check_all_with_table"
          disabled={!allKeys.length}
        />
        <Table
          order
          rowKey="id"
          columns={columns}
          dataSource={loopList}
          // onSelect={setSelectedKeys}
          // selectedRowKeys={selectedKeys}
          current={pageNum}
          pageSize={pageSize}
          onPageChange={setPage}
          total={total}
          loading={loading || switchLoading}
          rowSelection={{
            hideSelectAll: true,
            selectedRowKeys: selectedKeys,
            onSelect: (row, checked) => {
              if (checked) {
                setSelectedKeys((pre) => [...pre, row.id])
              } else {
                setSelectedKeys((pre) => pre.filter((k) => k !== row.id))
              }
            },
          }}
        />
        {total > 0 && (
          <div className="selected_count">
            已选 <span className="selected_count_num">{selectedKeys.length}</span> 条
          </div>
        )}
      </div>
      {contextHolder}
      {showProgress && <Progress progressInfo={progressInfo} onClose={onCancelCtrl} />}
    </MainWithFixedLeft>
  )
}
export default LightingManage
