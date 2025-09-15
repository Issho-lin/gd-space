/*
 * @Author: linqibin
 * @Date: 2023-04-19 14:46:56
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-21 17:34:53
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Modal, Table } from '@/components'
import { Checkbox, Input } from 'antd'
import { useCallback, useEffect, useMemo, useState } from 'react'
import type { NodeInfoType } from './tree'
import Tree from './tree'
import { productColumns, buildTreeData } from './const'
import styles from './product.module.less'
import { useApi } from '@/hooks'

export type ProductType = {
  subCategoryName: string
  subCategoryId: string
  productId: number
  productCode: string
  productName: string
}
interface IP {
  visible: boolean
  onCancel?: () => void
  onSubmit?: (data: ProductType[]) => void
}

const DeviceSelect: React.FC<IP> = ({ visible, onCancel, onSubmit }) => {
  // 服务端api
  const { useProductApi } = useApi('Scene')
  // 产品api
  const { fetchCategoryTree, categoryTree, fetchProductList, productList, total, loading } = useProductApi()
  // 获取产品
  useEffect(() => {
    fetchCategoryTree()
  }, [fetchCategoryTree])
  // 搜索参数
  const [searchKey, setSearchKey] = useState<string>()
  const [inputVal, setInputVal] = useState<string>()
  // 分页参数
  const [pageNum, setPageNum] = useState(1)
  // 已勾选
  const [checked, setChecked] = useState(false)
  // 产品da类id
  const [categoryId, setCategoryId] = useState<string>()
  // 产品小类id
  const [subCategoryId, setSubCategoryId] = useState<string>()
  // 点击搜索
  const onSearch = () => {
    setPageNum(1)
    setSearchKey(inputVal)
  }
  // 列表查询
  useEffect(() => {
    if (!visible) {
      return
    }
    fetchProductList({
      categoryId,
      subCategoryId,
      pageNum,
      pageSize: 10,
      productName: searchKey,
    })
  }, [categoryId, fetchProductList, pageNum, searchKey, subCategoryId, visible])
  // 树节点数据格式处理
  const formatTreeData = useMemo(() => {
    return buildTreeData(categoryTree)
  }, [categoryTree])
  // 产品树选择事件
  const onTreeChange = useCallback((info: NodeInfoType) => {
    setPageNum(1)
    setCategoryId(info.categoryId)
    setSubCategoryId(info.subCategoryId)
  }, [])
  //   勾选的设备key集合
  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])
  const [selectedRows, setSelectedRows] = useState<typeof productList>([])
  //   勾选设备
  const onRowSelect = useCallback((row: typeof productList[0], selected) => {
    if (selected) {
      setSelectedRowKeys((keys) => [...keys, row.productId])
      setSelectedRows((data) => [...data, row])
    } else {
      setSelectedRowKeys((keys) => {
        return keys.filter((k) => k !== row.productId)
      })
      setSelectedRows((data) => {
        return data.filter((d) => d.productId !== row.productId)
      })
    }
  }, [])
  // 全选
  const onAllSelect = useCallback(
    (keys, rows) => {
      // 取消
      if (keys.length === 0) {
        setSelectedRowKeys((pre) => {
          return pre.filter((k) => !productList.find((item) => item.productId === k))
        })
        setSelectedRows((pre) => {
          return pre.filter((p) => !productList.find((item) => item.productId === p.productId))
        })
        return
      }
      // 全选
      if (keys.length === productList.length) {
        setSelectedRowKeys((pre) => {
          return [...new Set([...pre, ...keys])]
        })
        setSelectedRows((pre) => {
          rows.forEach((row: any) => {
            if (!pre.find((p) => p.productId === row.productId)) {
              pre.push(row)
            }
          })
          return [...pre]
        })
      }
    },
    [productList],
  )

  // 构建展示在列表中的已勾选数据
  const showCheckedRows = useMemo(() => {
    return selectedRows.filter((item) => {
      return (
        (!searchKey || item.productName.includes(searchKey)) &&
        (!categoryId || item.categoryId === categoryId) &&
        (!subCategoryId || item.subCategoryId === subCategoryId)
      )
    })
  }, [categoryId, searchKey, selectedRows, subCategoryId])

  // 确认提交
  const onOk = () => {
    onSubmit?.(
      selectedRows.map((row) => ({
        subCategoryId: row.subCategoryId,
        subCategoryName: row.subCategoryName,
        productCode: row.productCode,
        productName: row.productName,
        productId: row.productId,
      })),
    )
    onCancel?.()
  }
  // 关闭弹窗重置数据
  useEffect(() => {
    if (!visible) {
      setPageNum(1)
      setInputVal(undefined)
      setSearchKey(undefined)
      setChecked(false)
      setSelectedRowKeys([])
      setSelectedRows([])
      setCategoryId(undefined)
      setSubCategoryId(undefined)
    }
  }, [visible])

  return (
    <Modal open={visible} width={1080} title="选择产品" onCancel={onCancel} onOk={onOk}>
      <div className={styles.content}>
        <div className={styles.left}>
          <h3 className={styles.title}>产品分类</h3>
          <div className={styles.tree}>
            <Tree treeData={formatTreeData} onSelect={onTreeChange} visible={visible} />
          </div>
        </div>
        <div className={styles.right}>
          <div className={styles.search}>
            <Input
              style={{ width: 196 }}
              placeholder="请输入产品名称"
              value={inputVal}
              onChange={(e) => setInputVal(e.target.value)}
            />
            <Button type="primary" icon="search" onClick={onSearch}>
              搜索
            </Button>
            <Checkbox
              style={{ marginLeft: 106 }}
              checked={checked}
              onChange={(e) => {
                setPageNum(1)
                setChecked(e.target.checked)
              }}
            >
              已勾选
            </Checkbox>
          </div>
          <Table
            rowKey="productId"
            columns={productColumns}
            dataSource={checked ? showCheckedRows : productList}
            total={checked ? showCheckedRows.length : total}
            // pagination={false}
            current={pageNum}
            onChange={setPageNum as any}
            rowSelection={{
              type: 'checkbox',
              onSelect: onRowSelect,
              selectedRowKeys,
              // hideSelectAll: true,
              onChange: onAllSelect,
            }}
            scrollY={300}
            pageSize={10}
            loading={loading}
          />
          <div className={styles.tip}>
            已选择 <span className={styles.num}>{selectedRowKeys.length}</span> 个产品
          </div>
        </div>
      </div>
    </Modal>
  )
}
export default DeviceSelect
