/*
 * @Author: linqibin
 * @Date: 2023-02-08 10:12:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-10 14:46:10
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Modal, Table } from '@/components'
// import { devColumns } from './const'
import DeviceTree from './deviceTree'
import { useApi } from '@/hooks'
import styles from './release.module.less'
import { useCallback, useEffect, useState } from 'react'
import type { RadioChangeEvent } from 'antd'
import { Input, Radio, Row, message } from 'antd'

interface IP {
  visible: boolean
  onCancel?: () => void
  onOk?: (values: any) => void
  categoryIds?: string
  projectId?: number
  confirmLoading?: boolean
}

const columns_1 = [
  {
    key: 'mediaName',
    title: '媒体名称',
  },
  {
    key: 'programId',
    title: '媒体ID',
  },
]

const columns_2 = [
  {
    key: 'dayName',
    title: '播表类型',
  },
  {
    key: 'dayId',
    title: '播表ID',
  },
]

const ReleaseModal: React.FC<IP> = ({ visible, onCancel, projectId, onOk, confirmLoading }) => {
  const {
    Release: { useMediaListApi, useDayPlayListApi },
  } = useApi('Integration')
  //   const { musicInfoPages, total, allKeys } =
  //     useMusicInfoApi()
  const [type, setType] = useState('1')

  const {
    getMediaInfoPages,
    mediaInfoPages,
    mediaInfoTotal,
    loading: mediaInfoLoading,
  } = useMediaListApi()
  const { getDayPlayTypePages, typePages, typeTotal, typeLoading } = useDayPlayListApi()

  const [page_1, setPage_1] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [selectedKeys_1, setSelectedKeys_1] = useState<React.Key[]>([])
  const [selectedRows_1, setSelectedRows_1] = useState<typeof mediaInfoPages>([])

  const [page_2, setPage_2] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [selectedKeys_2, setSelectedKeys_2] = useState<React.Key[]>([])
  const [selectedRows_2, setSelectedRows_2] = useState<typeof typePages>([])
  // const [indeterminate, setIndeterminate] = useState(false)
  // const [checkAll, setCheckAll] = useState(false)
  const [inputVal, setInputVal] = useState<string>()
  const [searchKey, setSearchKey] = useState<string>()

  const [treeCheckedKeys, setTreeCheckedKeys] = useState<string[]>([])

  const onTreeCheck = useCallback((keys: string[]) => {
    console.log(keys)
    setTreeCheckedKeys(keys)
  }, [])

  // const onCheckAllChange = useCallback(
  //   ({ target }) => {
  //     const { checked } = target
  //     if (checked) {
  //       setSelectedKeys_1(allKeys)
  //     } else {
  //       setSelectedKeys_1([])
  //     }
  //   },
  //   [allKeys],
  // )

  // useEffect(() => {
  //   if (allKeys.length > 0) {
  //     setIndeterminate(!!selectedKeys_1.length && selectedKeys_1.length < allKeys.length)
  //     setCheckAll(selectedKeys_1.length === allKeys.length)
  //   } else {
  //     setIndeterminate(false)
  //     setCheckAll(false)
  //   }
  // }, [allKeys.length, selectedKeys_1.length])

  useEffect(() => {
    // 节目
    if (!projectId || !visible || type === '2') {
      return
    }
    getMediaInfoPages({
      projectId,
      searchKey,
      ...page_1,
    })
  }, [getMediaInfoPages, page_1, projectId, searchKey, type, visible])

  useEffect(() => {
    // 播表
    if (!projectId || !visible || type === '1') {
      return
    }
    getDayPlayTypePages({
      projectId,
      dayName: searchKey,
      ...page_2,
    })
  }, [getDayPlayTypePages, page_2, projectId, searchKey, type, visible])

  useEffect(() => {
    if (!visible) {
      setTreeCheckedKeys([])

      setSelectedKeys_1([])
      setSelectedRows_1([])
      setPage_1((p) => ({
        ...p,
        pageNum: 1,
      }))

      setSelectedKeys_2([])
      setSelectedRows_2([])
      setPage_2((p) => ({
        ...p,
        pageNum: 1,
      }))

      setInputVal(undefined)
      setSearchKey(undefined)
    }
  }, [visible])

  const handleOk = useCallback(() => {
    const deviceIds = treeCheckedKeys
      .filter((item) => item.startsWith('device-'))
      .map((item) => item.replace('device-', ''))
    if (!deviceIds.length) {
      message.info('请选择设备')
      return
    }
    if (type === '1') {
      if (!selectedRows_1.length) {
        message.info('请选择要发布的节目')
        return
      }
      onOk?.({
        deviceIds,
        programName: selectedRows_1[0]?.mediaName,
        programId: selectedRows_1[0]?.programId,
        programType: 'program',
        programLength: selectedRows_1[0]?.programLength,
      })
    } else if (type === '2') {
      if (!selectedRows_2.length) {
        message.info('请选择要发布的播表')
        return
      }
      onOk?.({
        deviceIds,
        programName: selectedRows_2[0]?.dayName,
        programId: selectedRows_2[0]?.dayId,
        programType: 'day',
        programLength: undefined,
      })
    }
  }, [onOk, selectedRows_1, selectedRows_2, treeCheckedKeys, type])

  const onSearch = () => {
    setSearchKey(inputVal)
    setPage_1((p) => ({ ...p, pageNum: 1 }))
    setPage_2((p) => ({ ...p, pageNum: 1 }))
  }

  const onReset = () => {
    setInputVal(undefined)
    setSearchKey(undefined)
    setPage_1((p) => ({ ...p, pageNum: 1 }))
    setPage_2((p) => ({ ...p, pageNum: 1 }))
  }

  const onChangeType = (e: RadioChangeEvent) => {
    setType(e.target.value)
    if (e.target.value === '1') {
      setSelectedKeys_2([])
      setSelectedRows_2([])
      setPage_1((p) => ({ ...p, pageNum: 1 }))
    } else {
      setSelectedKeys_1([])
      setSelectedRows_1([])
      setPage_2((p) => ({ ...p, pageNum: 1 }))
    }
  }

  return (
    <Modal
      width={1000}
      title="实时发布"
      centered
      open={visible}
      onCancel={onCancel}
      onOk={handleOk}
      confirmLoading={confirmLoading}
    >
      <div className={styles.content}>
        <div className={styles.left}>
          <div className={styles.title}>选择设备</div>
          <div className={styles.scrollview}>
            <DeviceTree
              onCheck={onTreeCheck}
              checkedKeys={treeCheckedKeys}
              parentSelect={false}
              projectId={projectId}
            />
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.search}>
            <div className={styles.play_type}>
              <label>
                <span className={styles.required}>*</span> 选择发布内容
              </label>
            </div>
          </div>
          <Row justify="space-between" style={{ marginBottom: 10 }}>
            <Radio.Group value={type} onChange={onChangeType} buttonStyle="solid">
              <Radio.Button value="1">节目</Radio.Button>
              <Radio.Button value="2">播表</Radio.Button>
            </Radio.Group>
            <Row>
              <Input
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="输入播表类型/节目名称进行搜索"
                style={{ width: 260 }}
              />
              <ButtonSeries>
                <Button type="primary" onClick={onSearch}>
                  搜索
                </Button>
                <Button onClick={onReset}>重置</Button>
              </ButtonSeries>
            </Row>
          </Row>
          <div
            className={styles.table_check_box_container}
            style={{ display: type === '1' ? 'block' : 'none' }}
          >
            {/* <Checkbox
              indeterminate={indeterminate}
              checked={checkAll}
              onChange={onCheckAllChange}
              className={styles.check_all_with_table}
              disabled={!allKeys.length}
            /> */}
            <Table
              rowKey="programId"
              columns={columns_1}
              dataSource={mediaInfoPages}
              total={mediaInfoTotal}
              loading={mediaInfoLoading}
              current={page_1.pageNum}
              pageSize={page_1.pageSize}
              onPageChange={setPage_1}
              rowSelection={{
                type: 'radio',
                hideSelectAll: true,
                selectedRowKeys: selectedKeys_1,
                onSelect: (row, checked) => {
                  console.log(row, checked)
                  setSelectedKeys_1([row.programId])
                  setSelectedRows_1([row])
                  // if (checked) {
                  //   setSelectedKeys_1((pre) => [...pre, row.programId])
                  // } else {
                  //   setSelectedKeys_1((pre) => pre.filter((k) => k !== row.programId))
                  // }
                },
              }}
              scrollY={300}
            />
            {/* {mediaInfoPages?.length > 0 && (
              <div className={styles.tip}>
                已选择 <span className={styles.num}>{selectedKeys_1.length}</span> 项
              </div>
            )} */}
          </div>
          <div
            className={styles.table_check_box_container}
            style={{ display: type === '2' ? 'block' : 'none' }}
          >
            <Table
              rowKey="dayId"
              columns={columns_2}
              dataSource={typePages}
              total={typeTotal}
              loading={typeLoading}
              current={page_2.pageNum}
              pageSize={page_2.pageSize}
              onPageChange={setPage_2}
              rowSelection={{
                type: 'radio',
                hideSelectAll: true,
                selectedRowKeys: selectedKeys_2,
                onSelect: (row, checked) => {
                  console.log(row, checked)
                  setSelectedKeys_2([row.dayId])
                  setSelectedRows_2([row])
                },
              }}
              scrollY={300}
            />
          </div>
        </div>
      </div>
    </Modal>
  )
}
export default ReleaseModal
