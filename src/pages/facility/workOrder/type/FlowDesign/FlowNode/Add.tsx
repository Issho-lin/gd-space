/*
 * @Author: linqibin
 * @Date: 2023-07-06 08:43:25
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-29 11:40:00
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import plusIcon from '@/assets/img/flowDesign/plusIcon.png'
import { getUUID } from '@/utils/tool'
import { useFlowDesignStore } from '@store/flowDesign'
import { Menu, Popover } from 'antd'
import { useCallback } from 'react'
import { ActId_Prefix } from '../Config/const'
// import { useModel } from 'umi'

interface IP {
  node: FlowDesignNodeData
}

const FlowAddNode: React.FC<IP> = ({ node }) => {
  const { dispatchAddNode } = useFlowDesignStore()
  /** 添加普通节点 */
  const addNormalNode = useCallback((type: string, pNode?: FlowDesignNodeData) => {
    if (typeof pNode?.addable === 'object' && pNode.addable.normal) {
      return pNode.addable.normal()
    }
    const id = getUUID(23)
    return {
      id: ActId_Prefix + id,
      pid: pNode?.id,
      name: '普通节点',
      type,
      addable: true,
      childNode: null,
      actConfig: {},
    }
  }, [])
  /** 添加分支节点 */
  const addBranchNode = useCallback((type: string) => {
    const uid = getUUID()
    return {
      id: uid,
      name: '条件分支',
      type,
      addable: true,
      childNode: null,
      actConfig: {},
      conditionNodes: [
        {
          id: getUUID(),
          pid: uid,
          name: '条件1',
          type: '5',
          addable: true,
          deletable: true,
          childNode: null,
        },
        {
          id: getUUID(),
          pid: uid,
          name: '条件2',
          type: '5',
          addable: true,
          deletable: true,
          childNode: null,
        },
      ],
    }
  }, [])
  /** 添加子流程 */
  const addSubProcessNode = useCallback((type: string) => {
    return {
      id: getUUID(),
      name: '子流程',
      type,
      addable: true,
      childNode: null,
      actConfig: {},
    }
  }, [])
  /** 添加回访 */
  const addReturnVisitNode = useCallback((type: string) => {
    return {
      id: getUUID(),
      name: '回访',
      type,
      addable: true,
      childNode: null,
      actConfig: {},
    }
  }, [])
  const addType = useCallback(
    (type: string, pNode?: FlowDesignNodeData) => {
      let newNode: any = null
      switch (type) {
        case '1':
          newNode = addNormalNode(type, pNode)
          break
        case '2':
          newNode = addBranchNode(type)
          break
        case '3':
          newNode = addSubProcessNode(type)
          break
        case '4':
          newNode = addReturnVisitNode(type)
          break
        default:
          break
      }
      console.log(newNode, 'currentNode: ', node)
      if (newNode) {
        // 创建节点
        dispatchAddNode(node, newNode)
      }
    },
    [addBranchNode, addNormalNode, addReturnVisitNode, addSubProcessNode, dispatchAddNode, node],
  )

  const items = useCallback(
    (pNode?: FlowDesignNodeData) => {
      return [
        {
          key: '1',
          label: '自定义节点',
          onClick: () => addType('1', pNode),
        },
        {
          key: '2',
          label: '条件分支',
          disabled: true,
          onClick: () => addType('2', pNode),
        },
        {
          key: '3',
          label: '子流程',
          onClick: () => addType('3', pNode),
        },
        {
          key: '4',
          label: '回访',
          onClick: () => addType('4', pNode),
        },
      ]
    },
    [addType],
  )

  return (
    <div className="after-node-btn" style={{ visibility: node.addable ? 'visible' : 'hidden' }}>
      {typeof node.addable === 'object' && !!node.addable.normal && (
        <a onClick={() => addType('1', node)}>
          <img src={plusIcon} alt="" />
        </a>
      )}
      {typeof node.addable === 'boolean' && node.addable && (
        <Popover placement="right" trigger="hover" content={<Menu items={items(node)} />}>
          <img src={plusIcon} alt="" />
        </Popover>
      )}
    </div>
  )
}
export default FlowAddNode
