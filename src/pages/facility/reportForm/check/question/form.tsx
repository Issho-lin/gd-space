/*
 * @Author: linqibin
 * @Date: 2024-01-23 16:38:18
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-30 17:39:49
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
  ['1', '异常总数'],
  ['2', '判断异常数'],
  ['3', '数值异常数'],
  ['4', '异常描述'],
])

const CheckQuestionForm: React.FC = () => {
  const {
    query: { type },
  } = useLocation<{ type: string }>()

  const {
    ReportFormCheck: { useCheckQuestionApi },
  } = useApi('Facility')
  const { getCheckQuestionDetail, checkQuestionDetail, total, exportCheckQuestionDetail } =
    useCheckQuestionApi()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  useEffect(() => {
    getCheckQuestionDetail({
      ...page,
    })
  }, [getCheckQuestionDetail, page])

  const onExport = () => {
    exportCheckQuestionDetail({})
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
        dataSource={checkQuestionDetail}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
      />
    </Main>
  )
}
export default CheckQuestionForm
