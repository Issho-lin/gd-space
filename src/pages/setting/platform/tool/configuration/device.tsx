/*
 * @Author: linqibin
 * @Date: 2023-04-17 10:51:44
 * @LastEditors: liuyue
 * @LastEditTime: 2024-12-25 15:49:13
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Button, Modal, Table } from '@/components'
import { Checkbox, Input } from 'antd'
import {
  useCallback,
  useContext,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
  useState,
} from 'react'
import { useApi } from '@/hooks'
import Tree from './tree'
import { devColumns, buildTreeData } from './const'
import { ModeContext } from './index'
import type { NodeInfoType } from './tree'
import styles from './device.module.less'
import React from 'react'

export type DeviceType = {
  productCode: string
  productName: string
  productId: number
  devId: number
  deviceId: string
  deviceCode: string
  deviceName: string
}
interface IP {
  visible: boolean
  productId?: number
  subCategoryId?: string
  categoryId?: string
  byProduct?: boolean
  children?: React.ReactNode
  onCancel?: () => void
  onSubmit?: (data: any[]) => void
  templateId?: string
  id?: string
}

interface IRef {
  setPageNum?: React.Dispatch<React.SetStateAction<number>>
}

export const DeviceList: React.ForwardRefExoticComponent<IP & React.RefAttributes<IRef>> =
  React.forwardRef(
    (
      {
        children,
        templateId,
        id,
        visible,
        onCancel,
        onSubmit,
        productId,
        subCategoryId,
        categoryId,
        byProduct = false,
      },
      ref,
    ) => {
      // 项目id
      const { projectId } = useContext(ModeContext)
      // 服务端api
      const { useDeviceApi } = useApi('Scene')
      // 设备api
      const { fetchDeviceList, deviceList, total, loading } = useDeviceApi()
      // 搜索参数
      const [searchKey, setSearchKey] = useState<string>()
      const [inputVal, setInputVal] = useState<string>()
      // 分页参数
      const [pageNum, setPageNum] = useState(1)
      // 已勾选
      const [checked, setChecked] = useState(false)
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
        if (!projectId || !subCategoryId) {
          return
        }
        fetchDeviceList({
          searchKey,
          pageNum,
          pageSize: 10,
          projectId: +projectId,
          categoryId,
          subCategoryId,
          productId,
        })
      }, [
        categoryId,
        fetchDeviceList,
        pageNum,
        productId,
        projectId,
        searchKey,
        subCategoryId,
        visible,
      ])

      //   勾选的设备key集合
      const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])
      const [selectedRows, setSelectedRows] = useState<typeof deviceList>([])
      //   勾选设备
      const onRowSelect = useCallback((row: (typeof deviceList)[0], selected) => {
        if (selected) {
          setSelectedRowKeys((keys) => [...keys, row.id])
          setSelectedRows((data) => [...data, row])
        } else {
          setSelectedRowKeys((keys) => {
            return keys.filter((k) => k !== row.id)
          })
          setSelectedRows((data) => {
            return data.filter((d) => d.id !== row.id)
          })
        }
      }, [])
      // 全选
      const onAllSelect = useCallback(
        (keys, rows) => {
          // 取消
          if (keys.length === 0) {
            setSelectedRowKeys((pre) => {
              return pre.filter((k) => !deviceList.find((item) => item.id === k))
            })
            setSelectedRows((pre) => {
              return pre.filter((p) => !deviceList.find((item) => item.id === p.id))
            })
            return
          }
          // 全选
          if (keys.length === deviceList.length) {
            setSelectedRowKeys((pre) => {
              return [...new Set([...pre, ...keys])]
            })
            setSelectedRows((pre) => {
              rows.forEach((row: any) => {
                if (!pre.find((p) => p.id === row.id)) {
                  pre.push(row)
                }
              })
              return [...pre]
            })
          }
        },
        [deviceList],
      )
      // 确认提交
      const onOk = () => {
        onSubmit?.(
          selectedRows.map((row) => ({
            productCode: row.productCode,
            productId: row.productId,
            devId: row.id,
            deviceCode: row.deviceCode,
          })),
        )
        onCancel?.()
      }
      // 构建展示在列表中的已勾选数据
      const showCheckedRows = useMemo(() => {
        return selectedRows.filter((item) => {
          return (
            (!searchKey ||
              item.deviceName.includes(searchKey) ||
              item.deviceId.includes(searchKey)) &&
            (!categoryId || item.categoryId === categoryId) &&
            (!subCategoryId || item.subCategoryId === subCategoryId) &&
            (!productId || item.productId === productId)
          )
        })
      }, [categoryId, productId, searchKey, selectedRows, subCategoryId])

      //打开弹窗回显
      const { useRecordAPi } = useApi('Tool')
      const { devIdsByRecordId, getDevIdsByRecordId } = useRecordAPi()

      useEffect(() => {
        if (!id || !visible) return
        getDevIdsByRecordId({ recordId: id })
      }, [getDevIdsByRecordId, id, visible])

      useEffect(() => {
        const idList = devIdsByRecordId?.map((item: any) => {
          return {
            ...item,
            id: item.devId,
          }
        })
        setSelectedRows(idList || [])
        setSelectedRowKeys(
          idList?.map((item: any) => {
            return item.id
          }),
        )
      }, [devIdsByRecordId])

      // 关闭弹窗重置数据
      useEffect(() => {
        if (!visible) {
          setPageNum(1)
          setInputVal(undefined)
          setSearchKey(undefined)
          setChecked(false)
          setSelectedRowKeys([])
          setSelectedRows([])
        }
      }, [visible])

      useImperativeHandle(ref, () => ({
        setPageNum,
      }))

      return (
        <Modal open={visible} width={1280} title="关联设备" onCancel={onCancel} onOk={onOk}>
          <div className={styles.content}>
            {children}
            <div className={styles.right}>
              <div className={styles.search}>
                <Input
                  style={{ width: 196 }}
                  placeholder="请输入设备名称/ID查询"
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
                rowKey="id"
                columns={devColumns}
                dataSource={checked ? showCheckedRows : deviceList}
                total={checked ? showCheckedRows.length : total}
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
                已选择 <span className={styles.num}>{selectedRowKeys.length}</span> 个设备
              </div>
            </div>
          </div>
        </Modal>
      )
    },
  )

const DeviceSelect: React.FC<IP> = ({ visible, onCancel, onSubmit, templateId, id }) => {
  const ref = useRef<IRef>({})
  // 产品api
  const { useRecordAPi } = useApi('Tool')
  const { productTree, getProductTree } = useRecordAPi()
  // 获取产品树
  useEffect(() => {
    if (!templateId || !visible) return
    getProductTree({ templateId })
  }, [getProductTree, templateId, visible])
  // 产品大类id
  const [categoryId, setCategoryId] = useState<string>()
  // 产品小类id
  const [subCategoryId, setSubCategoryId] = useState<string>()
  // 产品id
  const [productId, setProductId] = useState<number>()
  // 产品树选择事件
  const onTreeChange = useCallback((info: NodeInfoType) => {
    setCategoryId(info.categoryId)
    setSubCategoryId(info.subCategoryId)
    setProductId(info.productId)
    ref.current.setPageNum?.(1)
  }, [])

  // 树节点数据格式处理
  const formatTreeData = useMemo(() => {
    return buildTreeData(productTree)
  }, [productTree])

  // 关闭弹窗重置数据
  useEffect(() => {
    if (!visible) {
      setCategoryId(undefined)
      setSubCategoryId(undefined)
      setProductId(undefined)
    }
  }, [visible])

  return (
    <DeviceList
      visible={visible}
      onCancel={onCancel}
      onSubmit={onSubmit}
      categoryId={categoryId}
      subCategoryId={subCategoryId}
      productId={productId}
      templateId={templateId}
      id={id}
      ref={ref}
    >
      <div className={styles.left}>
        <h3 className={styles.title}>产品选择</h3>
        <div className={styles.tree}>
          <Tree treeData={formatTreeData} onSelect={onTreeChange} visible={visible} />
        </div>
      </div>
    </DeviceList>
  )
}
export default DeviceSelect
