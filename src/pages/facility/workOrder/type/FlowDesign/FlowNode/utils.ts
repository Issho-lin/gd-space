/*
 * @Author: linqibin
 * @Date: 2023-07-12 08:35:34
 * @LastEditors: linqibin
 * @LastEditTime: 2023-12-08 17:04:28
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */

import { BUSINESS_CODE_ENUM } from '../../../common/const'

/** 添加节点，在 curNode 下插入 newNode，并更新到 node 上 */
export function addNode(
  node: FlowDesignNodeData | null,
  curNode: FlowDesignNodeData,
  newNode: FlowDesignNodeData,
) {
  //   从现有node树中找到当前节点
  if (node && node.id === curNode.id) {
    // 暂存当前节点的子节点
    const childNode = curNode.childNode
    // 把curNode原来的子节点挂到newNode下
    if (childNode) {
      childNode.pid = newNode.id
    }
    newNode.childNode = childNode
    // 再把newNode挂到curNode下
    newNode.pid = curNode.id
    // 最后更新到node上
    node.childNode = newNode
  } else if (node) {
    addNode(node.childNode, curNode, newNode)
    // 分支
    if (Array.isArray(node.conditionNodes)) {
      node.conditionNodes.forEach((item) => {
        addNode(item, curNode, newNode)
      })
    }
  }
}

/** 删除节点 */
export function deleteNode(node: FlowDesignNodeData | null, curNode: FlowDesignNodeData) {
  if (node && node.childNode && node.childNode.id === curNode.id) {
    // 暂存当前节点的子节点
    const childNode = curNode.childNode
    // 把curNode原来的子节点挂到其父节点下
    if (childNode) {
      childNode.pid = node.id
    }
    node.childNode = childNode
  } else if (node) {
    deleteNode(node.childNode, curNode)
  }
}

/** 更新节点配置项 */
export function updateNodeConfig(
  node: FlowDesignNodeData | null,
  curNode: FlowDesignNodeData,
  actConfig: any,
) {
  if (node && node.id === curNode.id) {
    node.actConfig = actConfig
    node.name = actConfig.actName
    node.id = actConfig.actId
  } else if (node) {
    updateNodeConfig(node.childNode, curNode, actConfig)
    // 分支
    if (Array.isArray(node.conditionNodes)) {
      node.conditionNodes.forEach((item) => {
        updateNodeConfig(item, curNode, actConfig)
      })
    }
  }
}

/** 构建配置信息列表 */
export function generateActConfigList(node: FlowDesignNodeData | null, config: any[] = []) {
  if (node) {
    if (node.actConfig?.actId) {
      config.push({
        ...node.actConfig,
        /** 覆盖历史脏数据 */
        dispatchMode:
          node.actConfig?.dispatchMode ??
          (node.actConfig?.businessCode === BUSINESS_CODE_ENUM.GD_DJD ? 1 : 0),
        grabMode: node.actConfig?.grabMode ?? 0,
        dispatchType: undefined,
      })
    }
    generateActConfigList(node.childNode, config)
    // 分支
    if (Array.isArray(node.conditionNodes)) {
      node.conditionNodes.forEach((item) => {
        generateActConfigList(item, config)
      })
    }
  }
  return config
}
