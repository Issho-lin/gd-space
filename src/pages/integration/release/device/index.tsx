/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:38:17
 * @LastEditors: linqibin
 * @LastEditTime: 2023-09-15 17:52:19
 * @Description: 集成系统-信息发布-设备列表
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, FuncButton, NewTitle, Table } from '@/components'
import { useApi, useTable } from '@/hooks'
import type { AreaTreeType } from '@/hooks/useApi/integration/common'
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import { useCallback, useEffect, useMemo, useState } from 'react'
import AreaTree from '../../common/tree'
import BindModal from '../../music/bind'
import { _columns } from './const'
const ReleaseDevice: React.FC = () => {
  const {
    Release: { useDeviceApi },
  } = useApi('Integration')
  const { total, deviceList, fetchBgDeviceList, remoteOpenDevice } = useDeviceApi()

  const { pageNum, pageSize, setPage } = useTable()
  const [addShow, setAddShow] = useState(false)

  const [projectId, setProjectId] = useState<number>()
  const [dataId, setDataId] = useState<number>()
  const [dataType, setDataType] = useState<string>()

  const onTreeSelect = useCallback(
    (node: AreaTreeType) => {
      setPage({ pageNum: 1 })
      setProjectId(node.projectId)
      setDataId(node.dataId)
      setDataType(node.dataType)
    },
    [setPage],
  )

  const fetchList = useCallback(() => {
    if (!projectId || !dataId || !dataType) {
      return
    }
    fetchBgDeviceList({
      pageNum,
      pageSize,
      projectId,
      dataId,
      dataType,
    })
  }, [dataId, dataType, fetchBgDeviceList, pageNum, pageSize, projectId])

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

  const onSwitch = useCallback(
    (record: any, openModel: number) => {
      remoteOpenDevice({
        deviceId: record.deviceId,
        openModel,
      }).then(() => {
        setPage((p) => ({ ...p }))
      })
    },
    [remoteOpenDevice, setPage],
  )

  const columns = useMemo(() => {
    return [
      ..._columns,
      {
        key: 'openModel',
        title: '开关',
        render: (v: number, record: any) => (
          <Button.Group>
            <Button size="small" type="primary" onClick={() => onSwitch(record, 1)}>
              开
            </Button>
            <Button size="small" onClick={() => onSwitch(record, 2)}>
              关
            </Button>
          </Button.Group>
        ),
      },
    ]
  }, [onSwitch])

  return (
    <MainWithFixedLeft tree={<AreaTree onSelect={onTreeSelect} />}>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['add']}
            render={{
              add: (
                <Button type="primary" icon="add" onClick={handleAdd}>
                  关联设备
                </Button>
              ),
            }}
          />
        }
      />
      <Table
        columns={columns}
        dataSource={deviceList}
        total={total}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        rowKey="id"
      />

      <BindModal
        visible={addShow}
        onCancel={onAddCancel}
        onOk={onAddOk}
        categoryIds="public_service"
      />
    </MainWithFixedLeft>
  )
}
export default ReleaseDevice
