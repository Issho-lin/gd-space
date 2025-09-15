/*
 * @Author: linqibin
 * @Date: 2024-01-19 11:06:39
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-28 16:01:34
 * @Description: 
 * 
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved. 
 */
import { FilterDropdown, Icon } from '@/components'
import { useMemo, useState } from 'react'

type PropsType = {
  _columns: any[]
}

export default function useFilters({ _columns }: PropsType) {
  const [visible, setVisible] = useState({})

  const columns = useMemo(() => {
    return _columns.map((item) => {
      if (item.filters) {
        return {
          ...item,
          filterDropdown: (
            <FilterDropdown
              filters={[
                {
                  value: -1,
                  label: '全部',
                },
                ...item.filters,
              ]}
              value={item.filterVal}
              onConfirm={(v) => {
                setVisible((pre) => ({
                  ...pre,
                  [item.key]: false,
                }))
                item.onFilter?.(v)
              }}
            />
          ),
          filterDropdownVisible: visible[item.key],
          filterIcon: <Icon name="filter" size={16} />,
          onFilterDropdownVisibleChange: (v: boolean) => {
            setVisible((pre) => ({
              ...pre,
              [item.key]: v,
            }))
          },
        }
      }
      return item
    })
  }, [_columns, visible])

  return [columns]
}
