/*
 * @Author: linqibin
 * @Date: 2024-01-17 10:33:49
 * @LastEditors: linqibin
 * @LastEditTime: 2024-12-12 16:48:45
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { SvgImg } from '@/components'
import type { Node } from '@antv/x6'
import styles from './node.module.less'
import type { INodeExtra } from '../../spaceSign/canvas'

const CustomNode: React.FC<{
  node: Node
  onClick?: (node: Node) => void
}> = ({ node, onClick }) => {
  const { dataName, dataType } = (node.getData() as INodeExtra) || {}

  return (
    <div className={styles.node} onClick={() => onClick?.(node)}>
      {/* <Icon className={styles.icon} name={subCategoryId} size={14} color="#ffffff" /> */}
      <span className={styles.dataName}>{dataName}</span>
      <SvgImg name={dataType} className={styles.icon} />
    </div>
  )
}

export default CustomNode
