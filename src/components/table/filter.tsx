/*
 * @Author: linqibin
 * @Date: 2022-02-25 09:54:40
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-26 11:06:18
 * @Description: 表格筛选下拉
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useState } from 'react'
import cx from 'classnames'
import styles from './filter.module.less'

type PropsType = {
  filters: OptionsType[]
  onConfirm?: (v: any) => void
  value?: React.Key
}

const FilterDropdown: React.FC<PropsType> = ({ filters, onConfirm, value }) => {
  const [filter, setFilter] = useState<React.Key>(-1)

  const handleClick = useCallback(
    (item: OptionsType) => {
      if (!value) {
        setFilter(item.value)
      }
      onConfirm?.(item.value)
    },
    [onConfirm, value],
  )

  return (
    <>
      <ul className={styles['filter-list']}>
        {filters?.map((item) => (
          <li
            value={item.value}
            onClick={() => handleClick(item)}
            key={item.value}
            className={cx(styles['filter-item'], {
              [styles.active]: value !== undefined ? value === item.value : filter === item.value,
            })}
            title={item.label}
          >
            {item.label}
          </li>
        ))}
      </ul>
      {/* <div className={styles.button}>
        <Button type="primary" onClick={handleConfirm}>
          确定
        </Button>
      </div> */}
    </>
  )
}
export default FilterDropdown
