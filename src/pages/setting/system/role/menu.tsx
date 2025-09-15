/*
 * @Author: linqibin
 * @Date: 2021-12-14 15:50:54
 * @LastEditors: linqibin
 * @LastEditTime: 2024-03-18 18:36:17
 * @Description: 树选择，提交附带父节点id，选择父节点自动全选子节点，选择子节点不影响父节点
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import { useCallback, useMemo, useEffect } from 'react'
import { Tree } from 'antd'
import { buildTreeOffspringMap } from '@/utils/format'
import type { TreeDataNode } from 'antd'

const AuthMenuTree: React.FC<{
  treeData: TreeDataNode[]
  onChange?: (data: any) => void
  checkedKeys?: any[]
  onCheck?: (key: any) => void
}> = ({ treeData, checkedKeys, onCheck, onChange }) => {
  // const [selectedKeys, setSelectedKeys] = useState<any[]>([])
  const data = useMemo(() => {
    if (Array.isArray(treeData) && treeData.length > 0) {
      return buildTreeOffspringMap(treeData)
    }
    return {}
  }, [treeData])

  // const loopParent = useCallback((tree, arr: any[]) => {
  //   arr.push(tree.value)
  //   if (tree.parent) {
  //     loopParent(tree.parent, arr)
  //   }
  //   return arr
  // }, [])
  const reconcileParent = useCallback((tree, arr: any[]) => {
    if (!tree) {
      return arr
    }
    arr.push(tree.value)
    if (tree.parent) {
      reconcileParent(tree.parent, arr)
    }
    return arr
  }, [])

  const reconcileChildren = useCallback((tree, arr: any[]) => {
    if (!tree) {
      return arr
    }
    for (const item of tree) {
      arr.push(item.value)
      if (Array.isArray(item.children) && item.children.length > 0) {
        reconcileChildren(item.children, arr)
      }
    }
    return arr
  }, [])

  const handleCheck = useCallback(
    ({ checked: keys }, { checked, node: { key } }) => {
      const { parent, children } = data[key]
      // 子节点自动选中
      const childrenValues = reconcileChildren(children, [])
      // 选中
      if (checked) {
        // 父节点自动选中
        const parentValues = reconcileParent(parent, [])
        const allKeys = [...new Set([...parentValues, ...childrenValues, ...keys])]
        onCheck?.(allKeys)
        // setSelectedKeys(allKeys)
      } else {
        // 取消
        // 子节点随着取消，父节点不动
        const allKeys = keys.filter((k: string) => !childrenValues.includes(k))
        onCheck?.(allKeys)
        // setSelectedKeys(allKeys)
      }
    },
    [data, onCheck, reconcileChildren, reconcileParent],
  )

  // useEffect(() => {
  //   try {
  //     console.log(checkedKeys)
  //     if (Array.isArray(checkedKeys)) {
  //       const parentValues: any[] = []
  //       // console.time()
  //       checkedKeys.forEach((k) => {
  //         const { parent } = data[k]
  //         if (parent) {
  //           parentValues.push(...reconcileParent(parent, []))
  //         }
  //       })
  //       // console.timeEnd()
  //       setSelectedKeys([...new Set([...parentValues, ...checkedKeys])])
  //     }
  //   } catch (err) {}
  // }, [checkedKeys, data, reconcileParent])

  useEffect(() => {
    onChange?.(checkedKeys)
  }, [checkedKeys, onChange])

  return (
    <Tree
      checkable
      treeData={treeData}
      onCheck={handleCheck as any}
      checkedKeys={checkedKeys}
      checkStrictly
    />
  )
}

export default AuthMenuTree
