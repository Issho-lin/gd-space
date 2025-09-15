/*
 * @Author: liuyue
 * @Date: 2023-01-05 10:31:10
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-29 17:53:42
 * @Description: 集成系统-广播设备
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { NewTitle, FuncButton, Table, Form, Button, Modal } from '@/components'
import FilterForm from './filter'
import { createColumns } from './const'
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import AreaTree from '../../common/tree'
import styles from './index.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import { useApi, useTable } from '@/hooks'
import { Checkbox, Slider, Switch, Tooltip, message } from 'antd'
import type { AreaTreeType } from '@/hooks/useApi/integration/common'
// import MusicInfoModal from './modal'
// import { DownOutlined } from '@ant-design/icons'
import BatchPlayModal from './batchPlay'

const InvadeAlarm: React.FC = () => {
  const {
    Music: { useMusicDeviceApi },
  } = useApi('Integration')

  const {
    getMusicDevicePages,
    total,
    loading,
    allKeys,
    musicDevicePages,
    controlMusicDevice,
    // ctrlLoading,
    setMusicDeviceVol,
    exportMusicDevice,
    exportLoading,
    // playMusicList,
    batchPlayMusicList,
    batchPlayLoading,
    batchPauseMusicList,
    batchPauseLoading,
    batchSetVol,
    batchVolLoading
  } = useMusicDeviceApi()

  const [filterForm] = Form.useForm()
  const { pageNum, pageSize, setPage, updateFilters, filters } = useTable(filterForm)
  const [projectId, setProjectId] = useState<number>()
  const [dataId, setDataId] = useState<number>()
  const [dataType, setDataType] = useState<string>()

  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])

  const fetchList = useCallback(() => {
    if (!projectId || !dataId || !dataType) {
      return
    }
    getMusicDevicePages({
      ...filters,
      pageNum,
      pageSize,
      projectId,
      dataId,
      dataType,
    })
  }, [dataId, dataType, getMusicDevicePages, filters, pageNum, pageSize, projectId])

  useEffect(() => {
    fetchList()
  }, [fetchList])

  const onSearch = () => {
    updateFilters()
    setPage({ pageNum: 1 })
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

  const handleExport = () => {
    if (!projectId || !dataId || !dataType) {
      return
    }
    exportMusicDevice({
      ...filters,
      projectId,
      dataId,
      dataType,
    })
  }

  const onSwitchChange = useCallback(
    (v, record: typeof musicDevicePages[0]) => {
      controlMusicDevice(
        {
          deviceId: record.deviceId,
          controlVal: +v,
          serverMusicId: record.serverMusicId,
        },
        updateFilters,
      )
    },
    [controlMusicDevice, updateFilters],
  )

  const [volumes, setVolumes] = useState<number[]>([])
  // const [playModels, setPlayModels] = useState<number[]>([])

  // const [visible, setVisible] = useState(false)

  useEffect(() => {
    if (!musicDevicePages.length) {
      return
    }
    setVolumes(musicDevicePages.map((item) => +item.curVol))
    // setPlayModels(musicDevicePages.map((item) => item.playModel ?? undefined))
  }, [musicDevicePages])

  const onVolumeChange = useCallback((v, index: number) => {
    setVolumes((pre) => {
      pre[index] = v
      return [...pre]
    })
  }, [])

  const onVolumeSubmit = useCallback(
    (v, record: typeof musicDevicePages[0]) => {
      setMusicDeviceVol(
        {
          deviceId: record.deviceId,
          volumeVal: v,
        },
        updateFilters,
      )
    },
    [setMusicDeviceVol, updateFilters],
  )

  // const [deviceId, setDeviceId] = useState<string>()
  // const [playModel, setPlayModel] = useState<number>()

  // const onPlayModelChange = useCallback((v, index: number, record: typeof musicDevicePages[0]) => {
  //   setPlayModels((pre) => {
  //     pre[index] = v
  //     return [...pre]
  //   })
  //   // console.log(record)
  //   setVisible(true)
  //   setDeviceId(record.deviceId)
  //   setPlayModel(v)
  // }, [])

  // const onConfirm = (ids: string[]) => {
  //   if (!deviceId || !playModel) {
  //     return
  //   }
  //   playMusicList(
  //     {
  //       deviceId,
  //       playModel,
  //       musicIds: ids,
  //     },
  //     () => {
  //       updateFilters()
  //       setVisible(false)
  //     },
  //   )
  // }

  const columns = useMemo(() => {
    return createColumns(
      [
        {
          key: '5',
          title: '启停控制',
          render: (_: any, record: typeof musicDevicePages[0]) => (
            <Switch
              className="action-switch"
              checkedChildren="开"
              unCheckedChildren="关"
              checked={!!record.runStatus}
              // loading={ctrlLoading}
              // disabled={!record.serverMusicId}
              onChange={(v) => {
                onSwitchChange(v, record)
              }}
            />
          ),
        },
        {
          key: 'curVol',
          title: '音量控制',
          render: (_: any, record: typeof musicDevicePages[0], idx: number) => (
            <Slider
              value={volumes[idx]}
              onChange={(v) => onVolumeChange(v, idx)}
              onChangeComplete={(v) => {
                onVolumeSubmit(v, record)
              }}
            />
          ),
        },
      ],
      []
      // [
      //   {
      //     key: 'playModel',
      //     title: '播放类型',
      //     render: (_: any, record: typeof musicDevicePages[0], idx: number) => (
      //       <Dropdown
      //         trigger={['click']}
      //         dropdownRender={() => <Menu>
      //             {PLAY_MODEL_OPTIONS.map((item) => (
      //               <Menu.Item
      //                 key={item.value}
      //                 onClick={() => onPlayModelChange(item.value, idx, record)}
      //               >
      //                 {item.label}
      //               </Menu.Item>
      //             ))}
      //           </Menu>
      //         }
      //       >
      //         <div className={styles.select_trigger}>
      //           <span>{PLAY_MODEL_MAP.get(playModels[idx])}</span>
      //           <DownOutlined style={{ color: '#d9d9d9' }} />
      //         </div>
      //       </Dropdown>
      //     ),
      //   },
      // ],
    )
  }, [onSwitchChange, onVolumeChange, onVolumeSubmit, volumes])

  const [showBatchPlay, setShowBatchPlay] = useState(false)

  const handleBatchPlay = () => {
    setShowBatchPlay(true)
  }

  const [modal, contextHolder] = Modal.useModal()

  const handleBatchPause = () => {
    if (!selectedKeys.length) {
      message.info('请选择设备')
      return
    }
    modal.confirm({
      title: '确定停止所选设备？',
      centered: true,
      onOk: () => {
        batchPauseMusicList(
          {
            deviceIds: selectedKeys as string[],
          },
          updateFilters,
        )
      },
    })
  }

  const handleFunction = (type: string) => {
    if (type === 'export') {
      handleExport()
    } else if (type === 'play') {
      handleBatchPlay()
    } else if (type === 'pause') {
      handleBatchPause()
    }
  }

  const onBatchPlayConfirm = (value: any) => {
    batchPlayMusicList(value, () => {
      setShowBatchPlay(false)
      updateFilters()
    })
  }

  const [showVolume, setShowVolume] = useState(false)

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

  const onVolume = () => {
    if (!selectedKeys.length) {
      message.info('请选择设备')
      return
    }
    setShowVolume(true)
  }

  const onVolumeConfirm = (v: number) => {
    console.log(v)
    batchSetVol(
      {
        volumeVal: v,
        deviceIds: selectedKeys as string[],
      },
      updateFilters,
    )
  }

  return (
    <MainWithFixedLeft tree={<AreaTree onSelect={onTreeSelect} />}>
      <NewTitle
        renderOperate={
          <FuncButton
            showCount={4}
            code={['play', 'pause', 'volume', 'export']}
            onClick={handleFunction}
            render={{
              volume: (
                <Tooltip
                  trigger={['click']}
                  placement="right"
                  overlayClassName="video-player-volume-overlay"
                  title={
                    <div style={{ width: 200 }}>
                      <Slider onChangeComplete={onVolumeConfirm} />
                    </div>
                  }
                  open={showVolume}
                  onOpenChange={(e) => {
                    if (!e) {
                      setShowVolume(e)
                    }
                  }}
                >
                  <Button type="primary" icon="volume" onClick={onVolume} loading={batchVolLoading}>
                    音量
                  </Button>
                </Tooltip>
              ),
              export: <Button type="primary" icon="export" loading={exportLoading} onClick={handleExport}>导出</Button>,
              pause: <Button type="primary" icon="pause" loading={batchPauseLoading} onClick={handleBatchPause}>停止</Button>
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} onReset={onSearch} />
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
          rowKey="deviceId"
          columns={columns}
          dataSource={musicDevicePages}
          total={total}
          current={pageNum}
          pageSize={pageSize}
          onPageChange={setPage}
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

      {/* <MusicInfoModal
        visible={visible}
        projectId={projectId}
        onCancel={() => setVisible(false)}
        onConfirm={onConfirm}
        playModel={playModel ?? 0}
      /> */}
      <BatchPlayModal
        visible={showBatchPlay}
        onCancel={() => setShowBatchPlay(false)}
        projectId={projectId}
        onOk={onBatchPlayConfirm}
        confirmLoading={batchPlayLoading}
      />
      {contextHolder}
    </MainWithFixedLeft>
  )
}
export default InvadeAlarm
