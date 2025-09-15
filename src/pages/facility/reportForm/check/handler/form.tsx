/*
 * @Author: linqibin
 * @Date: 2023-08-22 09:29:22
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-30 17:39:16
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Back, FuncButton, Table } from '@/components'
import { Row } from 'antd'
import { DetailColumns } from './const'
import { useApi, useLocation } from '@/hooks'
import { useEffect, useState } from 'react'
import Main from '@/layouts/main'

const SUB_TITLE_MAP = new Map([
  ['2', '路线任务完成数'],
  ['3', '路线任务未完成数'],
])

const CheckHandlerForm: React.FC = () => {
  const {
    query: { type },
  } = useLocation<{ type: string }>()

  const {
    ReportFormCheck: { useCheckHandlerApi },
  } = useApi('Facility')
  const { getCheckHandlerDetail, checkHandlerDetail, total, exportCheckHandlerDetail } =
    useCheckHandlerApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getCheckHandlerDetail({
      ...page,
    })
  }, [getCheckHandlerDetail, page])

  const onExport = () => {
    exportCheckHandlerDetail({})
  }
  return (
    <Main>
      <Row justify="space-between" align="middle" style={{ paddingBottom: 22 }}>
        <Back dir="rtl" text={SUB_TITLE_MAP.get(type)} />
        <FuncButton code={['export']} onClick={onExport} />
      </Row>
      <Table
        rowKey="id"
        columns={DetailColumns}
        dataSource={checkHandlerDetail}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
      />
    </Main>
  )
}
export default CheckHandlerForm
