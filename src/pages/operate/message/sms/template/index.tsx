/*
 * @Author: linqibin
 * @Date: 2024-01-22 15:40:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-22 09:31:43
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import SearchForm from './search'
import { useEffect, useReducer, useState } from 'react'
import { templateColumns } from '../const'
import { useApi } from '@/hooks'

const SmsTemplate: React.FC = () => {
  const { useSmsTemplateApi } = useApi('SMS')
  const { getSmsTemplatePages, SmsTemplatePages, total, syncSmsTemplate, loading } = useSmsTemplateApi()

  const [searchForm] = Form.useForm()

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const onSearch = () => {
    getQueryParams()
  }

  useEffect(() => {
    getSmsTemplatePages({
      ...queryParams,
      ...page,
    })
  }, [getSmsTemplatePages, page, queryParams])

  const onSync = () => {
    syncSmsTemplate.run()
  }

  return (
    <>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['sync']}
            render={{
              sync: (
                <Button
                  type="primary"
                  icon="sync"
                  onClick={onSync}
                  loading={syncSmsTemplate.loading}
                >
                  同步
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={templateColumns}
        dataSource={SmsTemplatePages}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
    </>
  )
}
export default SmsTemplate
