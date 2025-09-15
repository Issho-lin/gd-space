/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-30 17:40:17
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { Back, FuncButton, Table } from '@/components'
import { Row } from 'antd'
import { DetailColumns } from './const'
import { useApi, useLocation } from '@/hooks'
import { useEffect, useState } from 'react'
import Main from '@/layouts/main'

const SUB_TITLE_MAP = new Map([
  ['1', '任务总数'],
  ['2', '任务完成数'],
  ['3', '任务未完成数'],
  ['4', '已过期关闭数'],
  ['5', '未过期关闭数'],
])

const CheckSubTaskForm: React.FC = () => {
  const {
    query: { type },
  } = useLocation<{ type: string }>()

  const {
    ReportFormCheck: { useCheckSubTaskApi },
  } = useApi('Facility')
  const { getCheckSubTaskDetail, checkSubTaskDetail, total, exportCheckSubTaskDetail } =
    useCheckSubTaskApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getCheckSubTaskDetail({
      ...page,
    })
  }, [getCheckSubTaskDetail, page])

  const onExport = () => {
    exportCheckSubTaskDetail({})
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
        dataSource={checkSubTaskDetail}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
      />
    </Main>
  )
}
export default CheckSubTaskForm
