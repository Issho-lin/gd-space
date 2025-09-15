/*
 * @Author: linqibin
 * @Date: 2023-12-01 10:08:13
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 15:07:30
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import { Table, Title } from '@/components'
import List from './list'
import { useCallback, useEffect, useState } from 'react'
import { useApi } from '@/hooks'

const columns = [
  {
    key: 'programName',
    title: '节目名称',
  },
  {
    key: 'programLength',
    title: '节目时长',
  },
  {
    key: 'programBegin',
    title: '开始时间',
  },
  {
    key: 'programEnd',
    title: '结束时间',
  },
]

const PlayList: React.FC = () => {
  const {
    Release: { useDayPlayListApi },
  } = useApi('Integration')
  const { getDayPlayPublishPages, playPages, playTotal, playLoading } = useDayPlayListApi()

  const [dayId, setDayId] = useState<string>()
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const onTypeChange = useCallback((key: string) => {
    setDayId(key)
  }, [])

  useEffect(() => {
    if (!dayId) {
      return
    }
    getDayPlayPublishPages({
      ...page,
      dayId,
    })
  }, [dayId, getDayPlayPublishPages, page])

  return (
    <MainWithFixedLeft
      tree={<List onChange={onTypeChange} />}
      treeContainerStyle={{ padding: '30px 10px' }}
    >
      <Title />
      <Table
        order
        rowKey="id"
        columns={columns}
        dataSource={playPages}
        total={playTotal}
        loading={playLoading}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
      />
    </MainWithFixedLeft>
  )
}
export default PlayList
