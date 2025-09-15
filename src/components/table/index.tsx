/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-06 11:36:16
 * @Description: 通用表格组件
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ConfigProvider, Table } from 'antd'
import TdWithCopy from './copy'
import type { ColumnsType } from 'antd/es/table'
import type {
  ExpandableConfig,
  FilterValue,
  GetRowKey,
  SorterResult,
  TableRowSelection,
} from 'antd/es/table/interface'
import type { TableProps } from 'antd/lib'
import { useStyleStore } from '@store/style'

const _Table: React.FC<
  TableProps & {
    columns: ColumnsType<any>
    dataSource: any[]
    current?: number
    pageSize?: number
    total?: number
    onChange?: (current: number, pageSize: number) => void
    onPageChange?: (page: { pageNum: number; pageSize: number }) => void
    onFilterChange?: (filters: Record<string, FilterValue | null>) => void
    onSorterChange?: (sorter: SorterResult<any> | SorterResult<any>[]) => void
    order?: boolean
    orderWidth?: number
    onSelect?: (keys: React.Key[], rows: any[]) => void
    selectedRowKeys?: React.Key[]
    pagination?: boolean
    showSizeChanger?: boolean
    rowKey?: string | GetRowKey<any>
    // selectType?: 'checkbox' | 'radio'
    rowSelection?: TableRowSelection<any>
    scrollX?: any
    scrollY?: any
    rowClassName?: any
    visibility?: boolean
    onRow?: any
    id?: string
    components?: any
    expandable?: ExpandableConfig<any>
    showHeader?: boolean
    bordered?: boolean
  }
> = ({
  columns,
  dataSource,
  onChange,
  onPageChange,
  onFilterChange,
  onSorterChange,
  current,
  pageSize = 10,
  total,
  order,
  orderWidth,
  onSelect,
  selectedRowKeys,
  pagination = true,
  rowSelection,
  scrollX,
  scrollY,
  rowClassName,
  visibility,
  bordered = false,
  ...rest
}) => {
  const isShow = useMemo(() => {
    if (typeof visibility !== 'undefined') {
      return visibility
    } else {
      return true
    }
  }, [visibility])

  const _columns = useMemo(() => {
    const init = columns
    if (order && !init.find((item) => item.key === 'order')) {
      init.unshift({
        key: 'order',
        title: '序号',
        align: 'center',
        width: orderWidth || 60,
      })
    }
    if (!order) {
      init.forEach((item: any) => {
        if (item.key === 'order') {
          init.splice(item, 1)
        }
      })
    }
    return init?.map((item) => {
      const ellipsis = item.ellipsis ? { ellipsis: { showTitle: false } } : {}
      return {
        ...item,
        dataIndex: item.key,
        ...ellipsis,
        render: (text: string, record: any, index: number) => {
          const content: any = item.render ? item.render(text, record, index) : text
          const renderContent = typeof content !== 'number' && !content ? '--' : content
          if (React.isValidElement(content) || !ellipsis.ellipsis) {
            return renderContent
          }
          return <TdWithCopy padding={32}>{renderContent}</TdWithCopy>
        },
      }
    })
  }, [columns, order, orderWidth])
  const _dataSource = useMemo(() => {
    if (!order) {
      return dataSource
    }
    return dataSource?.map((item, index) => ({
      order: pageSize * ((current || 1) - 1) + (index + 1),
      ...item,
    }))
  }, [dataSource, current, pageSize, order])
  const _rowSelection = useMemo(() => {
    if (rowSelection) {
      return { rowSelection }
    }
    if (!onSelect) {
      return {}
    }
    return {
      rowSelection: {
        onChange: (selectedKeys: React.Key[], selectedRows: any[]) => {
          onSelect(selectedKeys, selectedRows)
        },
        selectedRowKeys,
      },
    }
  }, [onSelect, rowSelection, selectedRowKeys])
  const paginationConfig: any = useMemo(() => {
    return {
      current,
      pageSize,
      total,
      showSizeChanger: !!onPageChange,
      showTotal: (t: number) => `共${t}条`,
      pageSizeOptions: [10, 20, 50],
    }
  }, [current, onPageChange, pageSize, total])

  const setRowClassName = useCallback(
    (record: any, index: any) => {
      let className = ''
      className = index % 2 === 0 ? 'oddRow' : 'evenRow'

      const names = rowClassName?.(record, index)

      return [className].concat(names)
    },
    [rowClassName],
  )

  const [loading, setLoading] = useState(false)
  const timer = useRef(0)

  useEffect(() => {
    if (timer.current) {
      clearTimeout(timer.current)
      timer.current = 0
    }
    if (rest.loading) {
      setLoading(true)
    } else {
      timer.current = window.setTimeout(() => {
        setLoading(false)
      }, 200)
    }
  }, [rest.loading])

  const theme = useStyleStore((state) => state.theme)

  return (
    <ConfigProvider
      theme={
        theme === 'dark'
          ? { components: { Table: { borderColor: bordered ? '#1b40b2' : '#053D85' } } }
          : {}
      }
    >
      <Table
        {...rest}
        columns={_columns}
        scroll={{ x: scrollX, y: scrollY }}
        dataSource={_dataSource}
        pagination={pagination ? paginationConfig : false}
        onChange={(page: any, filters, sorter) => {
          onChange?.(page.current || 1, page.pageSize || pageSize)
          onPageChange?.({
            pageNum: page.current || 1,
            pageSize: page.pageSize || 10,
          })
          onFilterChange?.(filters)
          onSorterChange?.(sorter)
        }}
        {..._rowSelection}
        // @ts-ignore
        rowClassName={setRowClassName}
        style={{ display: isShow ? 'block' : 'none' }}
        bordered={bordered}
        loading={loading}
      />
    </ConfigProvider>
  )
}
export default _Table
