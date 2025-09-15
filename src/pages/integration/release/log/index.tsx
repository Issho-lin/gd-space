/*
 * @Author: liuyue
 * @Date: 2023-02-14 16:10:37
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-16 11:35:24
 * @Description: 发布记录
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useApi, useTable } from '@/hooks'
import { useCallback, useEffect, useMemo } from 'react'
import { _columns } from './const'
import FilterForm from './filter'
import Main from '@/layouts/main'

const ReleaseLog: React.FC = () => {
  const {
    Release: { usePublishRecordApi, useMediaTypeApi },
  } = useApi('Integration')
  const { publishList, total, fetchPublishList, exportPublishRecord, loading, exportLoading } =
    usePublishRecordApi()

  const { mediaTypeTree, fetchMediaTypeTree } = useMediaTypeApi()

  useEffect(() => {
    fetchMediaTypeTree()
  }, [fetchMediaTypeTree])

  //列表
  const [filterForm] = Form.useForm()
  const { page, pageNum, pageSize, setPage, filters, updateFilters } = useTable(filterForm)

  const queryParams = useMemo(() => {
    return {
      ...filters,
      mediaType: undefined,
      typeName: filters.mediaType?.label,
    }
  }, [filters])

  const onSearch = useCallback(() => {
    setPage({ pageNum: 1 })
    updateFilters()
  }, [setPage, updateFilters])

  useEffect(() => {
    console.log({ queryParams })
    fetchPublishList({ ...page, ...queryParams })
  }, [fetchPublishList, queryParams, page])

  //导出
  const exportTable = useCallback(() => {
    exportPublishRecord({ ...queryParams })
  }, [exportPublishRecord, queryParams])

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export']}
            render={{
              export: (
                <Button type="primary" icon="export" onClick={exportTable} loading={exportLoading}>
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <FilterForm form={filterForm} onSearch={onSearch} mediaTypeTree={mediaTypeTree} />
      </NewTitle>

      <Table
        columns={_columns}
        dataSource={publishList}
        rowKey="id"
        current={pageNum}
        pageSize={pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
    </Main>
  )
}
export default ReleaseLog
