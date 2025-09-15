/*
 * @Author: linqibin
 * @Date: 2023-06-16 08:44:16
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 17:56:26
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Form, NewTitle, Table } from '@/components'
import { useApi, useColumn, useFilters } from '@/hooks'
import { Tag } from 'antd'
import { useEffect, useReducer, useState } from 'react'
// import { history } from 'umi'
import { ExpireStatusMap, ExpireStatusOpt, _columns } from './const'
import styles from './index.module.less'
import LeftList from './leftList'
import SearchForm from './search'
import { useNavigate } from 'react-router-dom'

const MaturitySearch: React.FC = () => {
  const {
    AssetExpire: { useAssetExpireApi },
  } = useApi('Facility')
  const { getAssetExpirePage, total, assetExpirePage, setAssetExpirePage, loading } = useAssetExpireApi()
  
  const navigate = useNavigate()

  const [searchForm] = Form.useForm()

  const [id, setId] = useState<number>()
  // 分页参数
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [expireStatus, setExpireStatus] = useState(-1)

  const [queryParams, getQueryParams] = useReducer(() => {
    return searchForm.getFieldsValue()
  }, {})

  const onSearch = () => {
    getQueryParams()
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }

  const onReset = () => {
    searchForm.resetFields()
    setExpireStatus(-1)
    onSearch()
  }

  useEffect(() => {
    if (!id) {
      setAssetExpirePage([])
      return
    }
    getAssetExpirePage({
      ...page,
      ...queryParams,
      maturityAlertSettingId: id,
      expireStatus: expireStatus === -1 ? undefined : expireStatus,
    })
  }, [expireStatus, getAssetExpirePage, id, page, queryParams, setAssetExpirePage])

  const [filterColumns] = useFilters({
    _columns: [
      ..._columns,
      {
        key: 'expireStatus',
        title: '到期状态',
        filters: ExpireStatusOpt,
        filterVal: expireStatus,
        onFilter: setExpireStatus,
        render: (v: number) => (
          <Tag color={v === 0 ? 'success' : 'default'}>{ExpireStatusMap.get(v)}</Tag>
        ),
      },
    ],
  })

  const [columns] = useColumn({
    _columns: filterColumns,
    actions: ['overview'],
    fixed: 'right',
    width: 120,
    onClick: (_type, record) => navigate('/facilities/asset/ledger/3?id=' + record.id),
  })

  const [scrollY, setScrollY] = useState(innerHeight - 400)

  useEffect(() => {
    const resize = () => {
      setScrollY(innerHeight - 400)
    }
    window.addEventListener('resize', resize)
    return () => {
      window.removeEventListener('resize', resize)
    }
  }, [])

  return (
    <div className={styles.content}>
      <LeftList onChange={setId} />
      <div className={styles.right}>
        <NewTitle>
          <SearchForm form={searchForm} onSearch={onSearch} onReset={onReset} />
        </NewTitle>
        <Table
          rowKey="id"
          columns={columns}
          dataSource={assetExpirePage}
          pageSize={page.pageSize}
          scrollY={scrollY}
          total={total}
          onPageChange={setPage}
          current={page.pageNum}
          loading={loading}
        />
      </div>
    </div>
  )
}
export default MaturitySearch
