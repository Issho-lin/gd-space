/*
 * @Author: linqibin
 * @Date: 2023-05-04 18:30:36
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-05 11:07:55
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { create } from 'zustand'
import { devtools } from 'zustand/middleware'
import { immer } from 'zustand/middleware/immer'

import { getUUID } from '@/utils/tool'
import {
  addNode,
  deleteNode,
  updateNodeConfig,
} from '@/pages/facility/workOrder/type/FlowDesign/FlowNode/utils'

type FlowDesingState = {
  nodeData: FlowDesignNodeData
  setNodeData: (payload: FlowDesignNodeData) => void
  dispatchAddNode: (curNode: FlowDesignNodeData, newNode: FlowDesignNodeData) => void
  dispatchDeleteNode: (curNode: FlowDesignNodeData) => void
  dispatchUpdateNodeConfig: (curNode: FlowDesignNodeData, actConfig: any) => void
}

export const useFlowDesignStore = create<FlowDesingState>()(
  devtools(
    immer((set, get) => ({
      nodeData: {
        id: getUUID(),
        name: '待接单',
        type: '0',
        addable: true,
        childNode: null,
        actConfig: {},
      },
      setNodeData: (payload) => {
        set({ nodeData: payload })
      },
      dispatchAddNode: (curNode: FlowDesignNodeData, newNode: FlowDesignNodeData) => {
        const data = get().nodeData
        addNode(data, curNode, newNode)
        set({ nodeData: { ...data } })
      },
      dispatchDeleteNode: (curNode: FlowDesignNodeData) => {
        const data = get().nodeData
        deleteNode(data, curNode)
        set({ nodeData: { ...data } })
      },
      dispatchUpdateNodeConfig: (curNode: FlowDesignNodeData, actConfig: any) => {
        const data = get().nodeData
        updateNodeConfig(data, curNode, actConfig)
        set({ nodeData: { ...data } })
      },
    })),
  ),
)
