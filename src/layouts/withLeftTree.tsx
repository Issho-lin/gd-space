/*
 * @Author: linqibin
 * @Date: 2021-12-02 11:10:38
 * @LastEditors: linqibin
 * @LastEditTime: 2024-04-09 09:59:14
 * @Description: 左侧带树组件的页面布局容器
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import cx from 'classnames'
import Main from './main'
import styles from './withLeftTree.module.less'

const LayoutWithLeftTree: React.FC<{
  tree: React.ReactNode
  className?: string
  width?: number
  noGap?: boolean
  contentStyle?: React.CSSProperties
  contentClass?: string
  style?: React.CSSProperties
  children?: React.ReactNode
  treeStyle?: React.CSSProperties
}> = ({
  tree,
  children,
  className,
  width = 200,
  noGap,
  contentStyle,
  contentClass,
  style,
  treeStyle,
}) => {
  return (
    <Main
      style={{
        padding: 0,
        ...style,
      }}
    >
      <div className={cx(styles['layout-with-left-tree'], className, { [styles.noGap]: noGap })}>
        <div style={{ width, ...treeStyle }} className={styles['left-tree-container']}>
          {tree}
        </div>
        <div
          className={cx(styles.content, contentClass)}
          style={{
            marginLeft: width + (noGap ? 0 : 4),
            paddingLeft: noGap ? 0 : 18,
            ...contentStyle,
          }}
        >
          {children}
        </div>
      </div>
    </Main>
  )
}
export default LayoutWithLeftTree
