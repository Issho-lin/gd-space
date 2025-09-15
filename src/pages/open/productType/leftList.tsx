/*
 * @Author: linqibin
 * @Date: 2022-01-05 09:42:55
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 17:57:16
 * @Description: 开放平台-产品管理-侧边大类列表
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useState } from 'react'
import cx from 'classnames'
import { Icon, Message, Modal, Form, FuncButton, Loading } from '@/components'
import { useApi } from '@/hooks'
import { formData } from './const'
import { arrayMoveImmutable } from '@/utils/array'
import SortableList from './sortableList'
import styles from './leftList.module.less'
import type { CategoryOptionsType } from '@/api/common'

const LeftList: React.FC<{
  onSelect?: (id?: string, name?: string) => void
  fetchList: () => Promise<void>
  setCategoryList: React.Dispatch<React.SetStateAction<CategoryOptionsType[]>>
  categoryList: CategoryOptionsType[]
  loading: boolean
}> = ({ onSelect, fetchList, setCategoryList, categoryList, loading }) => {
  const { useProductTypeApi } = useApi('ProductType')
  const { dispatchAddOrUpdateProductCategory, dispatchUpdateCategorySort } = useProductTypeApi()

  const [editId, setEditId] = useState<string>()

  const [showModal, setShowModal] = useState(false)

  const [form] = Form.useForm()

  const handleAdd = useCallback(() => {
    if (editId) {
      Message.warning('请先保存未完成的编辑')
      return
    }
    setEditId('')
    setShowModal(true)
    form.resetFields()
  }, [editId, form])

  const onFinish = useCallback(
    (values) => {
      dispatchAddOrUpdateProductCategory.run(values, () => {
        fetchList()
        setShowModal(false)
      })
    },
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [fetchList],
  )

  const onSortEnd = useCallback(
    ({ oldIndex, newIndex }) => {
      setCategoryList((list) => {
        const sortList = arrayMoveImmutable(list, oldIndex, newIndex)
        const sorts = sortList.map((item, index) => ({
          categoryId: item.categoryId,
          sort: index + 1,
        }))
        dispatchUpdateCategorySort(sorts)
        return sortList
      })
    },
    [dispatchUpdateCategorySort, setCategoryList],
  )

  return (
    <>
      <div className={cx(styles['left-layout-tree'])}>
        <div className={styles.all}>
          <span>
            <Icon name="product" color="#4C4949" size={16} />
            产品大类（{categoryList.length}）
          </span>
          <FuncButton
            code={['add']}
            render={{
              add: <Icon name="add" onClick={handleAdd} />,
            }}
          />
        </div>
        <SortableList
          // @ts-ignore
          list={categoryList}
          onSelect={onSelect}
          onEditSuccess={async () => {
            await fetchList()
            setEditId(undefined)
          }}
          distance={5}
          onDeleteSuccess={fetchList}
          onSortEnd={onSortEnd}
          editId={editId}
          setEditId={setEditId}
        />
        <Loading show={loading}/>
      </div>
      <Modal
        title="新增产品大类"
        open={showModal}
        className={styles.leftListModel}
        onCancel={() => {
          setShowModal(false)
        }}
        onOk={() => {
          form.submit()
        }}
        confirmLoading={dispatchAddOrUpdateProductCategory.loading}
      >
        <Form
          form={form}
          data={formData}
          width={510}
          onFinish={onFinish}
          style={{ margin: 'auto' }}
          layout={{ labelCol: { span: 7 }, wrapperCol: { span: 14 } }}
        />
      </Modal>
    </>
  )
}
export default LeftList
