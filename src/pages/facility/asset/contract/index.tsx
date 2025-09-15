/*
 * @Author: linqibin
 * @Date: 2023-07-26 10:08:49
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-26 10:14:20
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Form, FuncButton, NewTitle, Table } from '@/components'
import { useEffect, useReducer, useState } from 'react'
import { columns } from './const'
import SearchForm from './search'
import MessageConfig from './config'
import { useApi } from '@/hooks'
import Main from '@/layouts/main'

const ContractExpireSearch: React.FC = () => {
  const {
    AssetContract: { useAssetContractApi },
  } = useApi('Facility')
  const { getContractPage, total, loading, contractPage, exportContract, dispatchMessageConfig } =
    useAssetContractApi()

  const [searchForm] = Form.useForm()

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })

  const onSearch = () => {
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    getQueryParams()
  }

  const onReset = () => {
    searchForm.resetFields()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
    getQueryParams()
  }

  useEffect(() => {
    getContractPage({
      ...page,
      ...queryParams,
    })
  }, [getContractPage, page, queryParams])

  const [showConfig, setShowConfig] = useState(false)

  const onFunction = (type: string) => {
    if (type === 'messageConfig') {
      setShowConfig(true)
    } else if (type === 'export') {
      exportContract.run(queryParams)
    }
  }

  const onOk = (value: any) => {
    dispatchMessageConfig.run(value, () => {
      setShowConfig(false)
      setPage((p) => ({
        ...p,
        pageNum: 1,
      }))
    })
  }

  return (
    <Main>
      <NewTitle
        renderOperate={
          <FuncButton
            code={['export', 'messageConfig']}
            showCount={2}
            onClick={onFunction}
            render={{
              export: (
                <Button
                  type="primary"
                  icon="export"
                  loading={exportContract.loading}
                  onClick={() => exportContract.run(queryParams)}
                >
                  导出
                </Button>
              ),
            }}
          />
        }
      >
        <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
      </NewTitle>
      <Table
        rowKey="id"
        columns={columns}
        dataSource={contractPage}
        current={page.pageNum}
        pageSize={page.pageSize}
        onPageChange={setPage}
        total={total}
        loading={loading}
      />
      <MessageConfig
        visible={showConfig}
        onClose={() => setShowConfig(false)}
        onOk={onOk}
        confirmLoading={dispatchMessageConfig.loading}
      />
    </Main>
  )
}
export default ContractExpireSearch
