/*
 * @Author: liuyue
 * @Date: 2023-01-05 10:31:10
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-29 17:36:10
 * @Description: 集成系统-广播设备
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NewTitle, FuncButton, Table, Button, Form } from '@/components'
import FilterForm from './filter'
import { createColumns } from './const'
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import AreaTree from '../common/tree'
import BindModal from './bind'
import './index.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi, useTable } from '@/hooks'
import { Slider, Switch } from 'antd'
import type { AreaTreeType } from '@/hooks/useApi/integration/common'
import type { BgMusicListType } from '@/api/integration/music'

const InvadeAlarm: React.FC = () => {
  const {
    Music: { useMusicApi },
  } = useApi('Integration')
  const {
    fetchBgMusicList,
    bgMusicList,
    total,
    dispatchExportBgMusicList,
    dispatchBgMusicSwichCtrl,
    dispatchBgMusicVolumeCtrl,
  } = useMusicApi()

  const [filterForm] = Form.useForm()
  const { pageNum, pageSize, setPage, updateFilters, filters } = useTable(filterForm)
  const [projectId, setProjectId] = useState<number>()
  const [dataId, setDataId] = useState<number>()
  const [dataType, setDataType] = useState<string>()

  const [addShow, setAddShow] = useState(false)

  const fetchList = useCallback(() => {
    if (!projectId || !dataId || !dataType) {
      return
    }
    fetchBgMusicList({
      ...filters,
      pageNum,
      pageSize,
      projectId,
      dataId,
      dataType,
    })
  }, [dataId, dataType, fetchBgMusicList, filters, pageNum, pageSize, projectId])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const handleAdd = () => {
    setAddShow(true)
  }

  const onAddCancel = useCallback(() => {
    setAddShow(false)
  }, [])

  const onAddOk = useCallback(() => {
    setAddShow(false)
    fetchList()
  }, [fetchList])

  const onSearch = () => {
    updateFilters()
    setPage({ pageNum: 1 })
  }

  const onTreeSelect = useCallback(
    (node: AreaTreeType) => {
      setPage({ pageNum: 1 })
      setProjectId(node.projectId)
      setDataId(node.dataId)
      setDataType(node.dataType)
    },
    [setPage],
  )

  const handleExport = () => {
    if (!projectId || !dataId || !dataType) {
      return
    }
    dispatchExportBgMusicList({
      ...filters,
      projectId,
      dataId,
      dataType,
    })
  }

  const onSwitchChange = useCallback(
    (v, record: BgMusicListType) => {
      dispatchBgMusicSwichCtrl(
        {
          projectId: record.projectId,
          controlVal: +v,
          devIds: [record.id],
        },
        updateFilters,
      )
    },
    [dispatchBgMusicSwichCtrl, updateFilters],
  )

  const [volumes, setVolumes] = useState<number[]>([])

  useEffect(() => {
    if (!bgMusicList.length) {
      return
    }
    setVolumes(bgMusicList.map((item) => +item.temp1))
  }, [bgMusicList])

  const onVolumeChange = useCallback((v, index: number) => {
    setVolumes((pre) => {
      pre[index] = v
      return [...pre]
    })
  }, [])

  const onVolumeSubmit = useCallback(
    (v, record: BgMusicListType) => {
      dispatchBgMusicVolumeCtrl(
        {
          projectId: record.projectId,
          volumeVal: v,
          devIds: [record.id],
        },
        updateFilters,
      )
    },
    [dispatchBgMusicVolumeCtrl, updateFilters],
  )

  const columns = useMemo(() => {
    return createColumns([
      {
        key: '5',
        title: '启停控制',
        render: (_: any, record: BgMusicListType) => (
          <Switch
            className="action-switch"
            checkedChildren="开"
            unCheckedChildren="关"
            checked={!!record.runStatus}
            onChange={(v) => {
              onSwitchChange(v, record)
            }}
          />
        ),
      },
      {
        key: 'temp1',
        title: '音量控制',
        render: (_: any, record: BgMusicListType, idx: number) => (
          <Slider
            value={volumes[idx]}
            onChange={(v) => onVolumeChange(v, idx)}
            onChangeComplete={(v) => {
              onVolumeSubmit(v, record)
            }}
          />
        ),
      },
    ])
  }, [onSwitchChange, onVolumeChange, onVolumeSubmit, volumes])

  return (
    <MainWithFixedLeft width={220} tree={<AreaTree onSelect={onTreeSelect} />}>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export', 'add']}
            onClick={handleExport}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={handleAdd}>
                  关联设备
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} onReset={onSearch} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={bgMusicList}
        total={total}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
      />
      <BindModal visible={addShow} onCancel={onAddCancel} onOk={onAddOk} />
    </MainWithFixedLeft>
  )
}
export default InvadeAlarm
