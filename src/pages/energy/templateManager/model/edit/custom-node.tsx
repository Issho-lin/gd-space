import { Graph, Node } from '@antv/x6'
import styles from './custom-node.module.less'
import cx from 'classnames'

interface IProps {
  node: Node
  graph?: Graph
  isPreview?: boolean
  id?: string
}
const ReactNode: React.FC<IProps> = ({ node, isPreview, id }) => {
  const data = node.getData()

  return (
    <div
      className={cx(styles.container, {
        [styles.onlytitle]: !isPreview,
        [styles['container-selected']]: id === data.id,
      })}
      style={{
        backgroundColor: data.modelColor,
        display: 'flex',
        justifyContent: 'center',
        alignItems: isPreview ? 'flex-start' : 'center',
        textAlign: isPreview ? 'left' : 'center',
      }}
    >
      <div className={styles.title} title={data.subItemName}>
        {data.subItemName}
      </div>
      {isPreview && (
        <>
          <div className={styles.property}>用能： {data.energyConsumption + data.basicUnit}</div>
          <div
            style={{ visibility: !data.hasChild ? 'hidden' : 'unset' }}
            className={styles.property}
          >
            损耗： {data.lossRate}
          </div>
        </>
      )}
    </div>
  )
}
export default ReactNode
