import { Search } from '@components'
import { useMemo, useState } from 'react'
import { Tree } from 'antd'
import styles from './tree.module.less'
import { cloneDeep } from 'lodash-es'
import type { ResEnergyLossView } from '@/api/energy/overview'

interface IProps {
  treeData?: ResEnergyLossView[]
  onSelect: (v: React.Key[]) => void
}
const TreeDir: React.FC<IProps> = ({ treeData, onSelect }) => {
  const [searchKey, setSearchKey] = useState<string>()
  const fliterTreeData = useMemo(() => {
    if (!searchKey) return treeData
    const logic = (nodes: ResEnergyLossView[]) => {
      const newNodes = nodes.filter((node) => {
        if (node.subItemName.indexOf(searchKey) === -1) {
          if (node.hasChild) {
            const child = logic(node.children)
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
  const renderTreeNode = (tree: ResEnergyLossView[]) => {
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
          />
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
