/*
 * @Author: linqibin
 * @Date: 2024-06-19 19:48:44
 * @LastEditors: linqibin
 * @LastEditTime: 2024-06-20 09:11:33
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import type { Graph, Node } from '@antv/x6'
import styles from './custom-node.module.less'
import cx from 'classnames'
interface IProps {
  node: Node
  graph?: Graph
  id?: string
}
const ReactNode: React.FC<IProps> = ({ node, id }) => {
  const data = node.getData()
  console.log(data)
  return (
    <div
      className={cx(styles.container, {
        [styles['container-selected']]: id === data.id,
      })}
      style={{
        backgroundColor: data.modelColor,
      }}
    >
      <div className={styles.title} title={data.subItemName}>
        {data.subItemName}
      </div>
      <div className={styles.item}>
        用能：{data.energyConsumption ?? '--'} {data.basicUnit}
      </div>
      <div className={styles.item}>
        损耗：{data.lossValue ?? '--'} {data.basicUnit}
      </div>
    </div>
  )
}
export default ReactNode
