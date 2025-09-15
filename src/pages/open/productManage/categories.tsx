/*
 * @Author: linqibin
 * @Date: 2022-01-10 16:20:55
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-14 16:16:35
 * @Description: 开放平台-产品管理-产品类型
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useState, useRef, useEffect, useCallback } from 'react'
import { Icon } from '@/components'
import cx from 'classnames'
import { useApi, useResize } from '@/hooks'
import styles from './categories.module.less'

const Categories: React.FC<{
  categoryOptions: OptionsType[]
  onCategory: (id?: string) => void
  onSubCategory: (id?: string) => void
}> = ({ categoryOptions, onCategory, onSubCategory }) => {
  const { useFetchProductSubCategoryOptionsApi } = useApi('Common')
  const { fetchProductSubCategoryOptions, subCategoryOptions } =
    useFetchProductSubCategoryOptionsApi()

  const [isCategoryOverflow, setIsCategoryOverflow] = useState(false)
  const [isSubCategoryOverflow, setIsSubCategoryOverflow] = useState(false)
  const [isCategoryCollapse, setIsCategoryCollapse] = useState(true)
  const [isSubCategoryCollapse, setIsSubCategoryCollapse] = useState(true)
  const [categoryId, setCategoryId] = useState<string>()
  const [subCategoryId, setSubCategoryId] = useState<string>()

  const categoryRef = useRef<HTMLUListElement>(null)
  const subCategoryRef = useRef<HTMLUListElement>(null)

  const handleCategoryOverflow = useCallback(() => {
    const el = categoryRef.current
    if (el) {
      const { scrollHeight } = el
      setIsCategoryOverflow(scrollHeight > 27)
    }
  }, [])

  const handleSubCategoryOverflow = useCallback(() => {
    const el = subCategoryRef.current
    if (el) {
      const { scrollHeight } = el
      setIsSubCategoryOverflow(scrollHeight > 27)
    }
  }, [])

  useEffect(() => {
    fetchProductSubCategoryOptions({
      productCategoryId: categoryId,
    })
  }, [categoryId, fetchProductSubCategoryOptions])

  useEffect(() => {
    onCategory?.(categoryId)
    setSubCategoryId(undefined)
  }, [categoryId, onCategory])

  useEffect(() => {
    onSubCategory?.(subCategoryId)
  }, [subCategoryId, onSubCategory])

  useEffect(() => {
    handleCategoryOverflow()
  }, [categoryOptions, handleCategoryOverflow])

  useEffect(() => {
    handleSubCategoryOverflow()
  }, [handleSubCategoryOverflow, subCategoryOptions])

  useResize(handleCategoryOverflow)
  useResize(handleSubCategoryOverflow)
  return (
    <>
      <div
        className={styles['category-list']}
        style={{
          height: isCategoryCollapse ? 27 : 'auto',
        }}
      >
        <span className={styles.label}>产品大类：</span>
        <ul ref={categoryRef} className={styles.list}>
          <li className={cx(styles.item, { [styles.active]: !categoryId })}>
            <a
              onClick={() => {
                setCategoryId(undefined)
              }}
            >
              全部
            </a>
          </li>
          {categoryOptions.map((item) => (
            <li
              key={item.value}
              className={cx(styles.item, { [styles.active]: categoryId === item.value })}
            >
              <a
                onClick={() => {
                  setCategoryId(item.value)
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
          {isCategoryOverflow && (
            <li className={styles.overflow} onClick={() => setIsCategoryCollapse((c) => !c)}>
              {/* {isCategoryCollapse && <Icon type="overflow" />} */}
              {isCategoryCollapse ? (
                <a>
                  <Icon name="overlay" />
                  展开
                </a>
              ) : (
                <a>
                  <Icon name="overlay-up" />
                  收起
                </a>
              )}
            </li>
          )}
        </ul>
      </div>
      <div
        className={styles['sub-category-list']}
        style={{
          height: isSubCategoryCollapse ? 27 : 'auto',
        }}
      >
        <span className={styles.label}>产品小类：</span>
        <ul ref={subCategoryRef} className={styles.list}>
          <li className={cx(styles.item, { [styles.active]: !subCategoryId })}>
            <a
              onClick={() => {
                setSubCategoryId(undefined)
              }}
            >
              全部
            </a>
          </li>
          {subCategoryOptions.map((item) => (
            <li
              key={item.value}
              className={cx(styles.item, { [styles.active]: subCategoryId === item.value })}
            >
              <a
                onClick={() => {
                  setSubCategoryId(item.value)
                }}
              >
                {item.label}
              </a>
            </li>
          ))}
          {isSubCategoryOverflow && (
            <li className={styles.overflow} onClick={() => setIsSubCategoryCollapse((c) => !c)}>
              {/* {isSubCategoryCollapse && <Icon type="overflow" />} */}
              {isSubCategoryCollapse ? (
                <a>
                  <Icon name="overlay" />
                  展开
                </a>
              ) : (
                <a>
                  <Icon name="overlay-up" />
                  收起
                </a>
              )}
            </li>
          )}
        </ul>
      </div>
    </>
  )
}
export default Categories
