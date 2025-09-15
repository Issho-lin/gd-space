/*
 * @Author: linqibin
 * @Date: 2021-12-01 15:54:12
 * @LastEditors: linqibin
 * @LastEditTime: 2024-09-04 17:50:08
 * @Description: 区域数据
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useEffect, useState, useCallback, useMemo } from 'react'
import { useApi } from '@/hooks'
import { LeftLayoutTree, Button, Table, Icon, FuncButton, NewTitle } from '@/components'
import { Form, message } from 'antd'
import { _columns } from './const'
import styles from './index.module.less'
import LayoutWithFixedLeft from '@/layouts/withFixedLeft'
import { useTranslation } from 'react-i18next'
const reconcileNode = (_tree: any, _id: number) => {
  let node: any = null
  const loop = (tree: any, id: number) => {
    if (!Array.isArray(tree) || !tree.length) {
      return null
    }
    for (let i = 0; i < tree.length; i++) {
      const item = tree[i]
      if (item.id === id) {
        node = item
        break
      }
      if (item.children) {
        loop(item.children, id)
      }
    }
    return node
  }
  return loop(_tree, _id)
}
const Region: React.FC = () => {
  const { t } = useTranslation('platform')
  const { useRegionApi } = useApi('Region')
  const { fetchRegionTree, regionTree, provinceList, dispatchInvokeRegion, regionTreeLoading } =
    useRegionApi()
  const [parentId, setParentId] = useState<number>()
  const [parentNode, setParentNode] = useState<any>()
  const [dataSource, setDataSource] = useState<any[]>([])
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])
  // const [pageIdx, setPageIdx] = useState(1)
  const [page, setPage] = useState({
    pageNum: 1,
    pageSize: 10,
  })
  const [form] = Form.useForm()
  const handleTreeSelect = useCallback((id, node) => {
    setSelectedKeys([])
    setParentId(id)
    setParentNode(node)
    // setPageIdx(1)
    setPage((p) => ({
      ...p,
      pageNum: 1,
    }))
  }, [])
  const handlePatchInvoke = useCallback(
    (status) => {
      if (!selectedKeys.length) {
        message.info(t('$请选择要操作的数据$'))
        return
      }
      dispatchInvokeRegion(
        {
          code: selectedKeys,
          status,
        },
        {
          onSuccess: async () => {
            const tree = await fetchRegionTree()
            if (parentId && tree) {
              setParentNode(reconcileNode(tree, parentId))
            }
          },
        },
      )
    },
    [dispatchInvokeRegion, fetchRegionTree, parentId, selectedKeys, t],
  )
  const columns = useMemo(() => {
    return [..._columns]
  }, [])
  useEffect(() => {
    fetchRegionTree()
  }, [fetchRegionTree])
  useEffect(() => {
    form.setFieldsValue({
      region: parentNode ? parentNode.title : t('$所有地区$'),
      status: parentNode ? (parentNode.status ? t('$已启用$') : t('$已禁用$')) : '',
    })
    if (!parentId) {
      setDataSource(
        provinceList.map((item, index) => ({
          order: index + 1,
          ...item,
        })),
      )
    } else {
      if (!parentNode.children) {
        setDataSource([
          {
            ...parentNode,
            order: 1,
          },
        ])
        return
      }
      const list = parentNode.children.map((item: any, index: number) => ({
        ...item,
        order: index + 2,
        children: null,
      }))
      setDataSource([
        {
          ...parentNode,
          order: 1,
          children: null,
        },
        ...list,
      ])
    }
  }, [parentId, parentNode, provinceList, form, t])

  useEffect(() => {
    console.log(_columns)
  }, [])
  return (
    <LayoutWithFixedLeft
      tree={
        <LeftLayoutTree
          treeData={regionTree}
          title={
            <>
              <Icon name="location" className={styles['location-icon']} />
              {t('$所有地区$')}
            </>
          }
          onSelect={handleTreeSelect}
        />
      }
      treeContainerStyle={{
        padding: 0,
      }}
    >
      <>
        <NewTitle
          renderOperate={
            <FuncButton
              code={['invoke']}
              render={{
                invoke: (
                  <Button.Group>
                    <Button type="primary" onClick={() => handlePatchInvoke(0)} icon="close">
                      {t('$禁用$')}
                    </Button>
                    <Button type="primary" onClick={() => handlePatchInvoke(1)} icon="confirm">
                      {t('$启用$')}
                    </Button>
                  </Button.Group>
                ),
              }}
            />
          }
        />
        {/* <div className={styles.form}>
          <Form layout="inline" form={form} colon={false}>
            <Form.Item label="地区" name="region">
              <Input disabled />
            </Form.Item>
            <Form.Item label="状态" name="status">
              <Input disabled />
            </Form.Item>
          </Form>
         </div> */}
        <Table
          columns={columns}
          dataSource={dataSource}
          onSelect={setSelectedKeys}
          selectedRowKeys={selectedKeys}
          current={page.pageNum}
          pageSize={page.pageSize}
          onPageChange={setPage}
          loading={regionTreeLoading}
          // current={pageIdx}
          // onChange={setPageIdx}
        />
      </>
    </LayoutWithFixedLeft>
  )
}
export default Region
