import { Graph, Node } from '@antv/x6'
import styles from './custom-node.module.less'
import cx from 'classnames'
interface IProps {
  node: Node
  graph?: Graph
  id?: string
}
const ReactNode: React.FC<IProps> = ({ node, id }) => {
  const data = node.getData()
  return (
    <div
      className={cx(styles.container, {
        [styles['container-selected']]: id === data.id,
      })}
      style={{
        backgroundColor: data.modelColor,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
      }}
    >
      <div className={styles.title} title={data.subItemName}>
        {data.subItemName}
      </div>
    </div>
  )
}
export default ReactNode
