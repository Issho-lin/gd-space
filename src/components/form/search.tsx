/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-13 14:11:57
 * @Description: antd-search
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { Input } from 'antd'
import cx from 'classnames'
import { Icon } from '@/components'
import styles from './search.module.less'
import type { SearchProps } from 'antd/es/input'

const Search: React.FC<SearchProps & { theme?: string }> = ({
  theme = 'light',
  className,
  ...props
}) => {
  if (theme === 'light') {
    return (
      <Input.Search
        className={cx(styles.search, styles[theme], className)}
        // suffix={<img src={require('@/assets/img/common/search.png')} width={21} height={21} />}
        suffix={<Icon name="zoom" />}
        autoComplete="off"
        // enterButton={<Icon name="search" />}
        {...props}
      />
    )
  }
  return <Input.Search className={styles.search} {...props} />
}
export default Search
