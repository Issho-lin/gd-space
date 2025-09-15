/*
 * @Author: linqibin
 * @Date: 2023-02-08 10:12:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-23 11:15:03
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, ButtonSeries, Table } from '@/components'
// import { devColumns } from './const'
import DeviceTree from './DeviceTree'
import { useApi } from '@/hooks'
import styles from './Media.module.less'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { RadioChangeEvent } from 'antd'
import { Input, Radio, Row } from 'antd'

interface IP {
  projectId?: number
  value?: { devicePaths?: string[]; programId?: number; programName?: string; programType?: string }
  onChange?: (v: IP['value']) => void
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

const ReleaseModal: React.FC<IP> = ({ projectId, value, onChange }) => {
  const {
    Release: { useMediaListApi, useDayPlayListApi },
  } = useApi('Integration')

  const { getMediaInfoPages, mediaInfoPages, mediaInfoTotal } = useMediaListApi()
  const { getDayPlayTypePages, typePages, typeTotal } = useDayPlayListApi()

  // const [programType, setType] = useState('program')
  const programType = useMemo(() => {
    return value?.programType || 'program'
  }, [value?.programType])

  const [page_1, setPage_1] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [page_2, setPage_2] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [inputVal, setInputVal] = useState<string>()
  const [searchKey, setSearchKey] = useState<string>()

  const onTreeCheck = useCallback(
    (keys: string[]) => {
      console.log(keys)
      onChange?.({
        ...value,
        devicePaths: keys,
      })
    },
    [onChange, value],
  )

  useEffect(() => {
    if (!projectId) {
      return
    }
    if (programType === 'program') {
      setPage_1((p) => ({
        ...p,
        pageNum: 1,
      }))
    } else if (programType === 'day') {
      setPage_2((p) => ({
        ...p,
        pageNum: 1,
      }))
    }
  }, [programType, projectId])

  useEffect(() => {
    // 节目
    if (!projectId || programType === 'day') {
      return
    }
    getMediaInfoPages({
      projectId,
      searchKey,
      ...page_1,
    })
  }, [getMediaInfoPages, page_1, projectId, searchKey, programType])

  useEffect(() => {
    // 播表
    if (!projectId || programType === 'program') {
      return
    }
    getDayPlayTypePages({
      projectId,
      dayName: searchKey,
      ...page_2,
    })
  }, [getDayPlayTypePages, page_2, projectId, searchKey, programType])

  const onSearch = () => {
    setSearchKey(inputVal)
    setPage_1((p) => ({ ...p, pageNum: 1 }))
    setPage_2((p) => ({ ...p, pageNum: 1 }))
  }

  // const onReset = () => {
  //   setInputVal(undefined)
  //   setSearchKey(undefined)
  //   setPage_1((p) => ({ ...p, pageNum: 1 }))
  //   setPage_2((p) => ({ ...p, pageNum: 1 }))
  // }

  const onChangeType = (e: RadioChangeEvent) => {
    onChange?.({
      ...value,
      programId: undefined,
      programName: undefined,
      programType: e.target.value,
    })
    if (e.target.value === 'program') {
      setPage_1((p) => ({ ...p, pageNum: 1 }))
    } else {
      setPage_2((p) => ({ ...p, pageNum: 1 }))
    }
  }

  return (
    <div className={styles.content}>
      <div className={styles.left}>
        <div className={styles.title}>选择设备</div>
        <div className={styles.scrollview}>
          <DeviceTree
            onCheck={onTreeCheck}
            checkedKeys={value?.devicePaths}
            parentSelect={false}
            projectId={projectId}
          />
        </div>
      </div>
      <div className={styles.right}>
        <div className={styles.search}>
          <div className={styles.play_type}>
            <label>
              <span className={styles.required}>*</span> 选择媒体内容
            </label>
          </div>
        </div>
        <Row justify="space-between" style={{ marginBottom: 10 }}>
          <Radio.Group value={programType} onChange={onChangeType} buttonStyle="solid">
            <Radio.Button value="program">节目</Radio.Button>
            <Radio.Button value="day">播表</Radio.Button>
          </Radio.Group>
          <Row>
            <Input
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
              placeholder="输入播表类型/节目名称"
              style={{ width: 200 }}
            />
            <ButtonSeries>
              <Button type="primary" onClick={onSearch}>
                搜索
              </Button>
              {/* <Button onClick={onReset}>重置</Button> */}
            </ButtonSeries>
          </Row>
        </Row>

        <div
          className={styles.table_check_box_container}
          style={{ display: programType === 'program' ? 'block' : 'none' }}
        >
          <Table
            rowKey="programId"
            columns={columns_1}
            dataSource={mediaInfoPages}
            total={mediaInfoTotal}
            current={page_1.pageNum}
            pageSize={page_1.pageSize}
            onPageChange={setPage_1}
            rowSelection={{
              type: 'radio',
              hideSelectAll: true,
              selectedRowKeys: value?.programId ? [value.programId] : [],
              onSelect: (row) => {
                onChange?.({
                  ...value,
                  programId: row.programId,
                  programName: row.mediaName,
                  programType: 'program',
                })
              },
            }}
            scrollY={260}
          />
        </div>
        <div
          className={styles.table_check_box_container}
          style={{ display: programType === 'day' ? 'block' : 'none' }}
        >
          <Table
            rowKey="dayId"
            columns={columns_2}
            dataSource={typePages}
            total={typeTotal}
            current={page_2.pageNum}
            pageSize={page_2.pageSize}
            onPageChange={setPage_2}
            rowSelection={{
              type: 'radio',
              hideSelectAll: true,
              selectedRowKeys: value?.programId ? [value.programId] : [],
              onSelect: (row) => {
                onChange?.({
                  ...value,
                  programId: row.dayId,
                  programName: row.dayName,
                  programType: 'day',
                })
              },
            }}
            scrollY={260}
          />
        </div>
      </div>
    </div>
  )
}
export default ReleaseModal
