/*
 * @Author: linqibin
 * @Date: 2023-10-18 16:40:21
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-01 10:02:12
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { Button, ButtonSeries, Form, FuncButton, NewTitle, Table } from '@/components'
import { Input } from 'antd'
import { useEffect, useReducer, useState } from 'react'
import { _columns } from './const'
import { useApi } from '@/hooks'
import Main from '@/layouts/main'

const MusicInfo: React.FC = () => {
  const {
    Music: { useMusicInfoApi },
  } = useApi('Integration')
  const { getMusicInfoPages, musicInfoPages, total, exportMusicInfo, loading, exportLoading } =
    useMusicInfoApi()

  const [form] = Form.useForm()
  const [queryParams, getQueryParams] = useReducer(() => {
    return form.getFieldsValue()
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  const onReset = () => {
    form.resetFields()
    onSearch()
  }

  useEffect(() => {
    getMusicInfoPages({
      ...page,
      ...queryParams,
    })
  }, [getMusicInfoPages, page, queryParams])

  const onExport = () => {
    exportMusicInfo(queryParams)
  }

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" icon="export" loading={exportLoading} onClick={onExport}>
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <Form form={form} layoutMode="inline">
          <Form.Item name="searchKey">
            <Input placeholder="输入音乐名称搜索" autoComplete="off" style={{ width: 260 }} />
          </Form.Item>
          <ButtonSeries>
            <Button type="primary" icon="search" onClick={onSearch}>
              查询
            </Button>
            <Button onClick={onReset}>重置</Button>
          </ButtonSeries>
        </Form>
      </NewTitle>
      <Table
        rowKey="serverMusicId"
        columns={_columns}
        dataSource={musicInfoPages}
        total={total}
        pageSize={page.pageSize}
        current={page.pageNum}
        onPageChange={setPage}
        loading={loading}
      />
    </Main>
  )
}
export default MusicInfo
