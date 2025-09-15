/*
 * @Author: linqibin
 * @Date: 2022-01-17 11:43:03
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-04 16:55:52
 * @Description: 门禁设备-授权
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useEffect, useState } from 'react'
import { Search, Table, Modal } from '@/components'
import {
  grantedClientCloumns,
  grantedStaffColumns,
  grantedTemporaryColumns,
  grantedEnterpriseStaffColumns,
} from './const'
import { useApi, useColumn } from '@/hooks'
import type { GrantedListType } from '@/api/community/access/device'

function useGrantedApi() {
  const { useAccessGrantedApi } = useApi('AccessDevice')
  return useAccessGrantedApi()
}

function useSearch(visible: boolean) {
  const [pageIdx, setPageIdx] = useState(1)
  const [filters, setFilters] = useState({})
  const [searchKey, setSearchKey] = useState('')

  const handleChange = useCallback((e) => {
    setSearchKey(e.target.value)
  }, [])

  const handleSearch = useCallback((value) => {
    setFilters({
      searchKey: value,
    })
    setPageIdx(1)
  }, [])
  useEffect(() => {
    if (!visible) {
      setPageIdx(1)
      setFilters({})
      setSearchKey('')
    }
  }, [visible])
  return {
    pageIdx,
    filters,
    setPageIdx,
    handleSearch,
    handleChange,
    searchKey,
  }
}

function useTableAction(onSuccess: () => void) {
  const { dispatchRevokeAuth } = useGrantedApi()
  const [modal, contextHolder] = Modal.useModal()
  const handleTableAction = useCallback(
    (type, record: GrantedListType) => {
      if (type === 'unAuth') {
        console.log(record)
        modal.confirm({
          title: '是否解除对该用户的授权？',
          centered: true,
          onOk: (close) => {
            dispatchRevokeAuth(
              {
                devId: record.devId,
                userId: record.userId,
                authType: record.authType,
                openingMode: record.openingMode,
              },
              () => {
                close()
                setTimeout(onSuccess, 1000)
              },
            )
          },
        })
      }
    },
    [dispatchRevokeAuth, onSuccess, modal],
  )
  return {
    handleTableAction,
    contextHolder,
  }
}

export const GrantedClient: React.FC<{
  id?: number
  visible: boolean
}> = ({ id, visible }) => {
  const { fetchGrantedClientList, clientList, clientTotal, clientLoading } = useGrantedApi()
  const { pageIdx, setPageIdx, filters, handleSearch, searchKey, handleChange } = useSearch(visible)
  const fetchList = useCallback(() => {
    if (!id) {
      return
    }
    fetchGrantedClientList({
      pageNum: pageIdx,
      pageSize: 10,
      devId: id,
      ...filters,
    })
  }, [fetchGrantedClientList, filters, id, pageIdx])

  const { handleTableAction, contextHolder } = useTableAction(fetchList)

  const [columns] = useColumn({
    _columns: grantedClientCloumns,
    actions: ['unAuth'],
    onClick: handleTableAction,
  })

  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <>
      <Search
        onSearch={handleSearch}
        onChange={handleChange}
        value={searchKey}
        placeholder="输入人员姓名或手机号搜索"
        style={{ marginBottom: 13 }}
      />
      <Table
        columns={columns}
        dataSource={clientList}
        total={clientTotal}
        current={pageIdx}
        // @ts-ignore
        onChange={setPageIdx}
        loading={clientLoading}
      />
      {contextHolder}
    </>
  )
}

export const GrantedStaff: React.FC<{
  id?: number
  visible: boolean
}> = ({ id, visible }) => {
  const { fetchGrantedStaffList, staffList, staffTotal, staffLoading } = useGrantedApi()
  const { pageIdx, setPageIdx, filters, handleSearch, searchKey, handleChange } = useSearch(visible)

  const fetchList = useCallback(() => {
    if (!id) {
      return
    }
    fetchGrantedStaffList({
      pageNum: pageIdx,
      pageSize: 10,
      devId: id,
      ...filters,
    })
  }, [fetchGrantedStaffList, filters, id, pageIdx])

  const { handleTableAction, contextHolder } = useTableAction(fetchList)

  const [columns] = useColumn({
    _columns: grantedStaffColumns,
    actions: ['unAuth'],
    onClick: handleTableAction,
  })

  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <>
      <Search
        onSearch={handleSearch}
        onChange={handleChange}
        value={searchKey}
        placeholder="输入人员姓名或手机号搜索"
        style={{ marginBottom: 13 }}
      />
      <Table
        columns={columns}
        dataSource={staffList}
        total={staffTotal}
        current={pageIdx}
        // @ts-ignore
        onChange={setPageIdx}
        loading={staffLoading}
      />
      {contextHolder}
    </>
  )
}

export const GrantedTemporary: React.FC<{
  id?: number
  visible: boolean
}> = ({ id, visible }) => {
  const { fetchGrantedTemporaryList, temporaryList, temporaryTotal, tempLoading } = useGrantedApi()
  const { pageIdx, setPageIdx, filters, handleSearch, handleChange, searchKey } = useSearch(visible)

  const fetchList = useCallback(() => {
    if (!id) {
      return
    }
    fetchGrantedTemporaryList({
      pageNum: pageIdx,
      pageSize: 10,
      devId: id,
      ...filters,
    })
  }, [fetchGrantedTemporaryList, filters, id, pageIdx])

  const { handleTableAction, contextHolder } = useTableAction(fetchList)

  const [columns] = useColumn({
    _columns: grantedTemporaryColumns,
    actions: ['unAuth'],
    onClick: handleTableAction,
  })

  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <>
      <Search
        onSearch={handleSearch}
        onChange={handleChange}
        value={searchKey}
        placeholder="输入人员姓名或手机号搜索"
        style={{ marginBottom: 13 }}
      />
      <Table
        columns={columns}
        dataSource={temporaryList}
        total={temporaryTotal}
        current={pageIdx}
        // @ts-ignore
        onChange={setPageIdx}
        loading={tempLoading}
      />
      {contextHolder}
    </>
  )
}

export const GrantedEnterpriseStaff: React.FC<{
  id?: number
  visible: boolean
}> = ({ id, visible }) => {
  const {
    fetchGrantedEnterpriseStaffList,
    enterpriseStaffList,
    enterpriseStaffTotal,
    enterpriseStaffLoading,
  } = useGrantedApi()
  const { pageIdx, setPageIdx, filters, handleSearch, searchKey, handleChange } = useSearch(visible)

  const fetchList = useCallback(() => {
    if (!id) {
      return
    }
    fetchGrantedEnterpriseStaffList({
      pageNum: pageIdx,
      pageSize: 10,
      devId: id,
      ...filters,
    })
  }, [fetchGrantedEnterpriseStaffList, filters, id, pageIdx])

  const { handleTableAction, contextHolder } = useTableAction(fetchList)

  const [columns] = useColumn({
    _columns: grantedEnterpriseStaffColumns,
    actions: ['unAuth'],
    onClick: handleTableAction,
  })

  useEffect(() => {
    fetchList()
  }, [fetchList])
  return (
    <>
      <Search
        onSearch={handleSearch}
        onChange={handleChange}
        value={searchKey}
        placeholder="输入人员姓名或手机号搜索"
        style={{ marginBottom: 13 }}
      />
      <Table
        columns={columns}
        dataSource={enterpriseStaffList}
        total={enterpriseStaffTotal}
        current={pageIdx}
        // @ts-ignore
        onChange={setPageIdx}
        loading={enterpriseStaffLoading}
      />
      {contextHolder}
    </>
  )
}
