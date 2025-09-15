/*
 * @Author: linqibin
 * @Date: 2022-04-25 18:53:24
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-22 16:51:58
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
import React, { useCallback, useEffect, useRef, useState } from 'react'
import { Icon } from '@/components'
import Tree from '../config/device/tree'
import { useApi } from '@/hooks'
import Project from '../config/device/project'

const LeftList: React.FC<{
  onSelect?: (node: any, projectId?: number) => void
}> = ({ onSelect }) => {
  const { useBuildingDeviceHouseApi } = useApi('BuildingDevice')

  const {
    fetchBuildingDeviceHouse,
    dispatchUpdateBuildingDeviceHouse,
    dispatchDeleteBuildingDeviceHouse,
    dispatchAddBuildingDeviceHouse,
  } = useBuildingDeviceHouseApi()

  const [projectId, setProjectId] = useState<number>()
  const [projectName, setProjectName] = useState<string>('')
  const [treeData, setTreeData] = useState<any[]>([])
  const [expandedKeys, setExpandedKeys] = useState<React.Key[]>([])
  const [selectedKeys, setSelectedKeys] = useState<React.Key[]>([])
  const [selectedNode, setSelectedNode] = useState<any>()
  const [addKey, setAddKey] = useState<React.Key>()

  const init = useRef(true)

  const onChangeProject = useCallback((opt) => {
    setProjectId(opt.value)
    setProjectName(opt.label)
    setExpandedKeys([])
    setTreeData([])
    setSelectedKeys([])
    setSelectedNode(undefined)
    init.current = true
  }, [])

  // 更新展开节点
  const updateExpandedKeys = useCallback(
    (key) => {
      if (!key) {
        setExpandedKeys([])
        return
      }
      if (expandedKeys.includes(key)) {
        setExpandedKeys((keys) => keys.filter((k) => k !== key))
      } else {
        setExpandedKeys((keys) => [...keys, key])
      }
    },
    [expandedKeys],
  )

  const handleAdd = useCallback(
    (id) => {
      setAddKey(id)
      if (!selectedNode || selectedNode.key === 'all') {
        console.log('---')
        setTreeData((tree) => [
          {
            title: ' ',
            key: 'add-item',
            isLeaf: false,
            parentId: null,
            level: 1,
            icon: <Icon name="document" />,
            className: 'root-node',
          },
          ...tree,
        ])
        return
      }
      const { isLeaf, parentId, key } = selectedNode
      console.log(isLeaf, parentId, key)
      // updateExpandedKeys(key)
      setExpandedKeys((keys) => [...keys, key])
      setTreeData((tree) => {
        return tree.map((d) => {
          if (d.key === (isLeaf ? parentId : key)) {
            return {
              ...d,
              children: [
                {
                  title: ' ',
                  key: 'add-item',
                  isLeaf: true,
                  parentId: isLeaf ? parentId : key,
                  level: 2,
                  // icon: <Svg name="house" />,
                  icon: <Icon name="pump" />,
                  className: 'leaf-node',
                },
                ...d.children,
              ],
            }
          }
          return d
        })
      })
    },
    [selectedNode],
  )

  const onLoadData = useCallback(
    (treeNode: any) => {
      const { children, key } = treeNode
      return new Promise<void>(async (resolve) => {
        if (children || !projectId) {
          resolve()
          return
        }
        const res = await fetchBuildingDeviceHouse({
          projectId,
          parentId: key,
          houseLevel: 2,
        })
        if (!res) {
          return
        }
        const newChildren = res.map((item) => ({
          title: item.houseName,
          key: item.id,
          isLeaf: true,
          parentId: item.parentId,
          parentName: item.parentName,
          projectId: item.systemProjectId,
          projectName: item.systemProjectName,
          level: item.houseLevel,
          // icon: <Svg name="house" />,
          icon: <Icon name="pump" />,
          className: 'leaf-node',
        }))
        setTreeData((pre) => {
          return pre.map((node) => {
            if (node.key === key) {
              return {
                ...node,
                loaded: true,
                children: newChildren,
              }
            }
            return node
          })
        })
        if (init.current) {
          setSelectedKeys([res[0]?.id])
          setSelectedNode(newChildren[0])
          init.current = false
        }
        resolve()
      })
    },
    [fetchBuildingDeviceHouse, projectId],
  )

  // 更新节点
  const updateTreeData = useCallback(
    (id, name, node, newId?: number) => {
      console.log(id)
      if (node.level === 1) {
        setTreeData((tree) => {
          return tree.map((d) => {
            if (d.key === id) {
              return {
                ...d,
                title: name,
                label: name,
                key: id === addKey ? newId : id,
                count: id === addKey ? 0 : d.count,
              }
            }
            return d
          })
        })
      }
      if (node.level === 2) {
        setTreeData((tree) => {
          return tree.map((d) => {
            if (d.key === node.parentId) {
              return {
                ...d,
                count: id === addKey ? d.count + 1 : d.count,
                // eslint-disable-next-line max-nested-callbacks
                children: d.children.map((c: any) => {
                  if (c.key === id) {
                    return {
                      ...c,
                      title: name,
                      label: name,
                      key: id === addKey ? newId : id,
                    }
                  }
                  return c
                }),
              }
            }
            return d
          })
        })
      }
    },
    [addKey],
  )

  // 编辑
  const onEdit = useCallback(
    (id, name, node, cb) => {
      console.log(id, name, node)
      if (id === addKey && projectId) {
        // 新增
        dispatchAddBuildingDeviceHouse(
          {
            houseName: name,
            parentId: node.parentId,
            systemProjectId: projectId,
            systemProjectName: projectName,
          },
          (newId) => {
            updateTreeData(id, name, node, newId)
            setAddKey(undefined)
            cb?.()
          },
        )
        return
      }
      // 编辑
      dispatchUpdateBuildingDeviceHouse(
        {
          id,
          houseName: name,
        },
        () => {
          updateTreeData(id, name, node)
          cb?.()
        },
      )
    },
    [
      addKey,
      dispatchAddBuildingDeviceHouse,
      dispatchUpdateBuildingDeviceHouse,
      projectId,
      projectName,
      updateTreeData,
    ],
  )

  // 删除
  const onDelete = useCallback(
    (node) => {
      console.log(node)
      dispatchDeleteBuildingDeviceHouse(
        {
          id: node.key,
        },
        () => {
          if (node.level === 1) {
            setTreeData((tree) => {
              return tree.filter((d) => d.key !== node.key)
            })
          } else if (node.level === 2) {
            setTreeData((tree) => {
              return tree.map((d) => {
                if (d.key === node.parentId) {
                  return {
                    ...d,
                    count: d.count - 1,
                    // eslint-disable-next-line max-nested-callbacks
                    children: d.children?.filter((c: any) => c.key !== node.key),
                  }
                }
                return d
              })
            })
          }
          if (node.key === selectedNode?.key) {
            setSelectedKeys([])
            setSelectedNode(undefined)
          }
        },
      )
    },
    [dispatchDeleteBuildingDeviceHouse, selectedNode?.key],
  )

  const handleSelect = useCallback(
    (node) => {
      setSelectedKeys([node.key])
      setSelectedNode(node)
      if (node.loaded) {
        updateExpandedKeys(node.key)
        return
      }
      setTimeout(() => {
        updateExpandedKeys(node.key)
        setTreeData((t) => [...t])
      }, 0)
    },
    [updateExpandedKeys],
  )

  useEffect(() => {
    ;(async () => {
      if (!projectId) {
        return
      }
      const res = await fetchBuildingDeviceHouse({
        projectId,
        parentId: null,
        houseLevel: 1,
      })
      if (!res?.length) {
        init.current = false
      }
      if (res) {
        setTreeData(
          res.map((item) => ({
            title: item.houseName,
            key: item.id,
            loaded: false,
            isLeaf: false,
            parentId: item.parentId,
            parentName: item.parentName,
            level: item.houseLevel,
            projectId: item.systemProjectId,
            projectName: item.systemProjectName,
            icon: <Icon name="document" />,
            className: 'root-node',
            count: item.houseNum,
          })),
        )
        setTimeout(() => {
          const firstNode = res[0]
          setExpandedKeys([firstNode?.id])
          setTreeData((t) => [...t])
        }, 0)
      }
    })()
  }, [fetchBuildingDeviceHouse, projectId])

  useEffect(() => {
    onSelect?.(selectedNode, projectId)
  }, [onSelect, projectId, selectedNode])

  return (
    <>
      <Project onChange={onChangeProject} />
      <Tree
        onLoadData={onLoadData}
        treeData={treeData}
        onSelect={handleSelect}
        expandedKeys={expandedKeys}
        selectedKeys={selectedKeys}
        onExpand={setExpandedKeys}
        onEditConfirm={onEdit}
        onDeleteConfirm={onDelete}
        onAdd={handleAdd}
        title="设备房分组"
      />
    </>
  )
}
export default LeftList
