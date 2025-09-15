/*
 * @Author: linqibin
 * @Date: 2023-01-09 11:57:29
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-08 16:23:39
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import cx from 'classnames'
// import { useModel } from 'umi'
// import { useEffect } from 'react'
import styles from './withFixedLeft.module.less'

const LayoutWithFixedLeft: React.FC<{
  tree: React.ReactNode
  className?: string
  width?: number
  contentStyle?: React.CSSProperties
  contentClass?: string
  treeContainerStyle?: React.CSSProperties
  treeContainerClass?: string
  children?: React.ReactNode
}> = ({
  tree,
  children,
  className,
  width = 200,
  contentStyle,
  contentClass,
  treeContainerStyle,
  treeContainerClass,
}) => {
  // const { setPageFixedLeft, pageFixedLeft } = useModel('useFixed')

  // useEffect(() => {
  //   setPageFixedLeft(true)
  //   return () => {
  //     setPageFixedLeft(false)
  //   }
  // }, [setPageFixedLeft])

  // if (!pageFixedLeft) {
  //   return null
  // }

  return (
    <>
      <div className={cx(styles['layout-with-left-tree'], className)}>
        <div
          style={{ width, ...treeContainerStyle }}
          className={cx(styles['left-tree-container'], treeContainerClass)}
        >
          {tree}
        </div>
        <div
          className={cx(styles.content, contentClass)}
          style={{
            ...contentStyle,
          }}
        >
          {children}
        </div>
      </div>
    </>
  )
}
export default LayoutWithFixedLeft
