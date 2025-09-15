/*
 * @Author: linqibin
 * @Date: 2022-01-12 14:14:35
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-04 17:50:52
 * @Description: 开放平台-产品类型-支持拖拽排序的大类列表
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useCallback, useEffect } from 'react'
import { SortableContainer, SortableElement } from 'react-sortable-hoc'
import { useApi } from '@/hooks'
import cx from 'classnames'
import { FuncButton, Icon, Modal } from '@/components'
import { Input } from 'antd'
import styles from './sortableList.module.less'
import type { CategoryOptionsType } from '@/api/common'

type SortableItemPropsType = {
  item: CategoryOptionsType
  index: number
  selectId?: string
  editId?: string
  hoverId?: string
  editName?: string
  setHoverId: React.Dispatch<React.SetStateAction<string | undefined>>
  setEditId: React.Dispatch<React.SetStateAction<string | undefined>>
  setSelectId: React.Dispatch<React.SetStateAction<string | undefined>>
  setSelectName: React.Dispatch<React.SetStateAction<string>>
  setSelectIdx: React.Dispatch<React.SetStateAction<number>>
  setEditName: React.Dispatch<React.SetStateAction<string>>
  handleConfirm: (e: any) => void
  handleDelete: (id: string, name: string) => void
}

const SortableItem = SortableElement(
  ({
    item,
    index,
    selectId,
    editId,
    hoverId,
    editName,
    setHoverId,
    setSelectId,
    setEditId,
    setSelectName,
    setSelectIdx,
    setEditName,
    handleConfirm,
    handleDelete,
  }: SortableItemPropsType) => {
    return (
      <li
        className={cx(styles['list-item'], {
          [styles.active]: item.categoryId === selectId,
        })}
        onMouseEnter={() => setHoverId(item.categoryId)}
        onMouseLeave={() => setHoverId(undefined)}
        onClick={() => {
          if (item.categoryId) {
            setSelectId(item.categoryId)
            setSelectName(item.categoryName)
            setSelectIdx(index)
          }
        }}
      >
        <div className={styles.content}>
          <Icon name="document" className={styles.icon} />
          {item.categoryId === editId ? (
            <Input
              style={{ height: 26, paddingRight: 8 }}
              value={editName}
              onClick={(e) => {
                e.stopPropagation()
              }}
              onChange={(e) => setEditName(e.target.value)}
              suffix={
                <Icon name="confirm" className={styles['confirm-icon']} onClick={handleConfirm} />
              }
            />
          ) : (
            <span className={styles.text}>{item.categoryName}</span>
          )}
        </div>
        {item.categoryId !== editId && (
          <div className={styles.action}>
            <span className={styles.count}>{item.productSubCategoryNum}</span>
            {hoverId === item.categoryId && (
              <FuncButton
                code={['edit', 'delete']}
                render={{
                  edit: (
                    <Icon
                      name="edit2"
                      onClick={(e) => {
                        e.stopPropagation()
                        setEditId(item.categoryId)
                        setEditName(item.categoryName)
                      }}
                      color="#757171"
                    />
                  ),
                  delete: (
                    <Icon
                      name="delete"
                      color="#757171"
                      onClick={() => handleDelete(item.categoryId, item.categoryName)}
                    />
                  ),
                }}
              />
            )}
          </div>
        )}
      </li>
    )
  },
)

type SortableListPropsType = {
  list: CategoryOptionsType[]
  onEditSuccess?: () => void
  onDeleteSuccess?: () => void
  editId?: string
  setEditId: React.Dispatch<React.SetStateAction<string | undefined>>
  onSelect?: (id?: string, name?: string) => void
}

const SortableList = SortableContainer(
  ({
    list,
    onEditSuccess,
    onDeleteSuccess,
    editId,
    setEditId,
    onSelect,
  }: SortableListPropsType) => {
    const [hoverId, setHoverId] = useState<string>()
    const { useProductTypeApi } = useApi('ProductType')

    const { dispatchDeleteProductCategory, dispatchAddOrUpdateProductCategory } =
      useProductTypeApi()

    const [selectIdx, setSelectIdx] = useState(-1)
    const [editName, setEditName] = useState('')

    const [selectId, setSelectId] = useState<string>()
    const [selectName, setSelectName] = useState('')

    const handleDelete = useCallback(
      (id: string, name: string) => {
        Modal.confirm({
          title: `确认删除${name}?`,
          onOk: (close) => {
            if (id) {
              dispatchDeleteProductCategory(
                {
                  categoryId: id,
                },
                () => {
                  let nextSelectItem: any = {}
                  if (selectIdx > 0) {
                    setSelectIdx((idx) => idx - 1)
                    nextSelectItem = list[selectIdx - 1]
                  } else if (list.length > 1) {
                    nextSelectItem = list[1]
                    setSelectIdx(1)
                  }
                  if (nextSelectItem) {
                    setSelectId(nextSelectItem.value)
                    setSelectName(nextSelectItem.label)
                  } else {
                    setSelectId(undefined)
                    setSelectName('')
                  }
                  // fetchProductCategoryList()
                  onDeleteSuccess?.()
                  close()
                },
              )
            }
          },
        })
      },
      [dispatchDeleteProductCategory, selectIdx, list, onDeleteSuccess],
    )

    const handleConfirm = useCallback(
      (e) => {
        e.stopPropagation()
        if (!editName || !editId) {
          return
        }
        dispatchAddOrUpdateProductCategory.run(
          {
            categoryName: editName,
            categoryId: editId,
            isEdit: true,
          },
          onEditSuccess,
        )
      },
      // eslint-disable-next-line react-hooks/exhaustive-deps
      [editId, editName, onEditSuccess],
    )

    useEffect(() => {
      onSelect?.(selectId, selectName)
    }, [onSelect, selectId, selectName])

    useEffect(() => {
      if (!selectId && list.length > 0) {
        const { categoryId, categoryName } = list[0]
        setSelectId(categoryId)
        setSelectName(categoryName)
      }
    }, [list, selectId])
    return (
      <ul className={styles.list}>
        {list.map((item, index) => {
          return (
            <SortableItem
              key={item.categoryId}
              index={index}
              // @ts-ignore
              item={item}
              handleConfirm={handleConfirm}
              handleDelete={handleDelete}
              hoverId={hoverId}
              setHoverId={setHoverId}
              editId={editId}
              setEditId={setEditId}
              editName={editName}
              setEditName={setEditName}
              selectId={selectId}
              setSelectId={setSelectId}
              setSelectName={setSelectName}
              setSelectIdx={setSelectIdx}
            />
          )
        })}
      </ul>
    )
  },
)

export default SortableList
