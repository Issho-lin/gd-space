import { Search } from '@components'
import { useMemo, useState } from 'react'
import { EnergyGraph } from '@/api/energy'
import { Tree } from 'antd'
import styles from './tree.module.less'
import { cloneDeep } from 'lodash-es'

interface IProps {
  treeData?: EnergyGraph.ResEnergyGraphTreeData[]
  onSelect: (v: React.Key[]) => void
}
const TreeDir: React.FC<IProps> = ({ treeData, onSelect }) => {
  const [searchKey, setSearchKey] = useState<string>()
  const fliterTreeData = useMemo(() => {
    if (!searchKey) return treeData
    const logic = (nodes: EnergyGraph.ResEnergyGraphTreeData[]) => {
      let newNodes = nodes.filter((node) => {
        if (node.subItemName.indexOf(searchKey) === -1) {
          if (node.hasChild) {
            let child = logic(node.children)
            if (child.length) {
              node.children = child
              return true
            }
            return false
          } else {
            return false
          }
        } else {
          return true
        }
      })
      return newNodes
    }
    const res = logic(cloneDeep(treeData) ?? [])
    return res
  }, [searchKey, treeData])
  const renderTreeNode = (tree: EnergyGraph.ResEnergyGraphTreeData[]) => {
    return tree?.map((data) => {
      if (data.hasChild) {
        return (
          <Tree.TreeNode
            title={<span className={styles.item}>{data.subItemName}</span>}
            key={data.id}
          >
            {renderTreeNode(data.children)}
          </Tree.TreeNode>
        )
      } else {
        return (
          <Tree.TreeNode
            title={<span className={styles.item}>{data.subItemName}</span>}
            key={data.id}
          ></Tree.TreeNode>
        )
      }
    })
  }
  return (
    <>
      <Search
        style={{ marginBottom: 8, width: '100%' }}
        placeholder="模型名称"
        onChange={(e) => setSearchKey(e.target.value)}
      />
      <Tree className={styles.cusTree} showLine defaultExpandAll onSelect={onSelect}>
        {renderTreeNode(fliterTreeData ?? [])}
      </Tree>
    </>
  )
}
export default TreeDir
