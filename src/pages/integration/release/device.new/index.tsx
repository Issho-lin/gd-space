/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:38:17
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-01 17:28:40
 * @Description: 集成系统-信息发布-设备列表
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import {
  Button,
  ButtonSeries,
  Form,
  FuncButton,
  Modal,
  NewTitle,
  Select,
  Table,
} from '@/components'
import { useApi, useTable } from '@/hooks'
import type { AreaTreeType } from '@/hooks/useApi/integration/common'
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import React, { useCallback, useEffect, useState } from 'react'
import AreaTree from '../../common/tree'
import { _columns, runStatusOptions } from './const'
import { Checkbox, Input, Slider, Tooltip, message } from 'antd'
import Release from './release'
import styles from './index.module.less'

const ReleaseDeviceNew: React.FC = () => {
  const {
    Release: { useMediaPropertyApi },
  } = useApi('Integration')
  const {
    total,
    loading,
    mediaPropertyPages,
    getMediaPropertyPages,
    allKeys,
    batchCtrlPlay,
    batchCtrlVolume,
    dispatchRelease,
  } = useMediaPropertyApi()

  const [searchForm] = Form.useForm()

  const { pageNum, pageSize, setPage, filters, updateFilters } = useTable(searchForm)

  const [projectId, setProjectId] = useState<number>()
  const [dataId, setDataId] = useState<number>()
  const [dataType, setDataType] = useState<string>()

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])

  const [visible, setVisible] = useState(false)

  const onSearch = () => {
    updateFilters()
    setPage({ pageNum: 1 })
  }

  const onReset = () => {
    searchForm.resetFields()
    onSearch()
  }

  useEffect(() => {
    setSelectedKeys([])
  }, [filters?.searchKey, filters?.runStatus])

  const onTreeSelect = useCallback(
    (node: AreaTreeType) => {
      setPage({ pageNum: 1 })
      setProjectId(node.projectId)
      setDataId(node.dataId)
      setDataType(node.dataType)
      setSelectedKeys([])
    },
    [setPage],
  )

  const fetchList = useCallback(() => {
    if (!projectId || !dataId || !dataType) {
      return
    }
    getMediaPropertyPages({
      pageNum,
      pageSize,
      projectId,
      dataId,
      dataType,
      ...filters,
    })
  }, [dataId, dataType, filters, getMediaPropertyPages, pageNum, pageSize, projectId])

  useEffect(() => {
    fetchList()
  }, [fetchList])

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

  const [showVolume, setShowVolume] = useState(false)

  const onRelease = () => {
    setVisible(true)
  }

  const onReleaseConfirm = (values: any) => {
    console.log(values)
    dispatchRelease.run(values, () => {
      updateFilters()
      setVisible(false)
    })
  }

  const onVolume = () => {
    if (!selectedKeys.length) {
      message.info('请选择设备')
      return
    }
    setShowVolume(true)
  }

  const onVolumeConfirm = (v: number) => {
    console.log(v)
    batchCtrlVolume.run(
      {
        curVol: v,
        deviceIds: selectedKeys as string[],
      },
      updateFilters,
    )
  }

  const [modal, contextHolder] = Modal.useModal()

  const onFunction = (type: string) => {
    console.log(type)
    if (type === 'play' || type === 'pause') {
      if (!selectedKeys.length) {
        message.info('请选择设备')
        return
      }
      modal.confirm({
        title: `确定${type === 'play' ? '播放' : '停止'}所选设备？`,
        centered: true,
        onOk: async () => {
          return await batchCtrlPlay.runAsync(
            {
              runStatus: type === 'play' ? 1 : 0,
              deviceIds: selectedKeys as string[],
            },
            updateFilters,
          )
        },
      })
    }
  }

  return (
    <MainWithFixedLeft
      tree={
        <div className={styles['tree-container']}>
          <h3 className={styles.title}>发布区域</h3>
          <AreaTree onSelect={onTreeSelect} hasFloor={true} />
        </div>
      }
    >
      <NewTitle
        renderOperate={
          <FuncButton
            showCount={4}
            code={['release', 'play', 'pause', 'volume']}
            onClick={onFunction}
            render={{
              release: (
                <Button type="primary" icon="submit" onClick={onRelease}>
                  发布
                </Button>
              ),
              volume: (
                <Tooltip
                  trigger={['click']}
                  placement="right"
                  title={
                    <div style={{ width: 200 }}>
                      <Slider onChangeComplete={onVolumeConfirm} min={0} max={15} />
                    </div>
                  }
                  open={showVolume}
                  onOpenChange={(e) => {
                    if (!e) {
                      setShowVolume(e)
                    }
                  }}
                >
                  <Button type="primary" icon="volume" onClick={onVolume} loading={batchCtrlVolume.loading}>
                    音量
                  </Button>
                </Tooltip>
              ),
            }}
          />
        }
      >
        <Form layoutMode="inline" form={searchForm}>
          <Form.Item name="searchKey">
            <Input
              placeholder="输入设备名称/设备编号/媒体名称"
              style={{ width: 240 }}
              autoComplete="off"
            />
          </Form.Item>
          <Form.Item name="runStatus">
            <Select
              placeholder="选择运行状态"
              options={runStatusOptions}
              style={{ width: 140 }}
              allowClear
            />
          </Form.Item>
          <ButtonSeries>
            <Button type="primary" icon="search" onClick={onSearch}>
              搜索
            </Button>
            <Button onClick={onReset}>重置</Button>
          </ButtonSeries>
        </Form>
      </NewTitle>

      <div className={styles.table_check_box_container}>
        <Checkbox
          indeterminate={indeterminate}
          checked={checkAll}
          onChange={onCheckAllChange}
          className={styles.check_all_with_table}
          disabled={!allKeys.length}
        />
        <Table
          order
          columns={_columns}
          dataSource={mediaPropertyPages}
          total={total}
          current={pageNum}
          pageSize={pageSize}
          onPageChange={setPage}
          rowKey="deviceId"
          loading={loading}
          rowSelection={{
            hideSelectAll: true,
            selectedRowKeys: selectedKeys,
            onSelect: (row, checked) => {
              if (checked) {
                setSelectedKeys((pre) => [...pre, row.deviceId])
              } else {
                setSelectedKeys((pre) => pre.filter((k) => k !== row.deviceId))
              }
            },
          }}
        />
        {total > 0 && (
          <div className={styles.selected_count}>
            已选 <span className={styles.selected_count_num}>{selectedKeys.length}</span> 条
          </div>
        )}
      </div>
      <Release
        visible={visible}
        projectId={projectId}
        onCancel={() => setVisible(false)}
        onOk={onReleaseConfirm}
        confirmLoading={dispatchRelease.loading}
      />
      {contextHolder}
    </MainWithFixedLeft>
  )
}
export default ReleaseDeviceNew
