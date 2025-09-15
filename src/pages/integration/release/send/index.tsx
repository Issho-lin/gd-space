/*
 * @Author: linqibin
 * @Date: 2023-01-05 10:44:11
 * @LastEditors: linqibin
 * @LastEditTime: 2023-04-06 10:44:48
 * @Description: 集成系统-信息发布-实时发布
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useTable } from '@/hooks'
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import { Input, message } from 'antd'
import { useCallback, useEffect, useState } from 'react'
import AreaTree from './tree'
import { _columns } from './const'
import { useApi } from '@/hooks'

const ReleaseSend: React.FC = () => {
  const [filterForm] = Form.useForm()
  const { pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const {
    Release: { useMediaSendApi },
  } = useApi('Integration')
  const { fetchMediaList, total, mediaList, dispatchPublishMedia } = useMediaSendApi()

  const [projectId, setProjectId] = useState<number>()
  const [buildIds, setBuildIds] = useState<number[]>([])
  const [medialIds, setMedialIds] = useState<number[]>([])

  useEffect(() => {
    if (!projectId) {
      return
    }
    fetchMediaList({
      pageNum,
      pageSize,
      projectId,
      ...filters,
    })
  }, [fetchMediaList, filters, pageNum, pageSize, projectId])

  const handleRelease = () => {
    // console.log('发布...')
    // console.log(buildIds, medialIds)
    if (!projectId || !buildIds.length) {
      message.info('请选择要发布的区域')
      return
    }
    if (!medialIds.length) {
      message.info('请选择要发布的媒体内容')
      return
    }
    dispatchPublishMedia({
      projectId,
      buildIds,
      medialIds,
    })
  }

  const onProject = useCallback(
    (id) => {
      setProjectId(id)
      setPage({ pageNum: 1 })
      setMedialIds([])
    },
    [setPage],
  )

  const onBuildCheck = useCallback((keys) => {
    console.log(keys)
    setBuildIds(keys)
  }, [])

  return (
    <MainWithFixedLeft tree={<AreaTree onProject={onProject} onCheck={onBuildCheck} />}>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['release']}
            render={{
              release: (
                <Button type="primary" icon="submit" onClick={handleRelease}>
                  发布
                </Button>
              ),
            }}
          />
        }
      >
        <Form layoutMode="inline" form={filterForm}>
          <Form.Item name="mediaName">
            <Input style={{ width: 220 }} placeholder="请输入媒体名称" />
          </Form.Item>
        </Form>
        <Button type="primary" icon="search" onClick={updateFilters}>
          搜索
        </Button>
      </NewTitle>
      <Table
        rowKey="id"
        columns={_columns}
        dataSource={mediaList}
        // @ts-ignore
        onSelect={setMedialIds}
        selectedRowKeys={medialIds}
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
      />
    </MainWithFixedLeft>
  )
}
export default ReleaseSend
