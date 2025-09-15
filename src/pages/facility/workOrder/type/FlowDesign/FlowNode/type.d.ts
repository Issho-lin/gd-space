/*
 * @Author: linqibin
 * @Date: 2023-07-06 10:58:13
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-29 11:02:56
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
declare interface FlowDesignNodeData {
  id: string
  pid?: string
  name: string
  type: string
  addable: boolean | { normal: () => FlowDesignNodeData }
  deletable?: boolean
  configId?: string
  actConfig: Record<string, any>
  sequenceFlow?: string
  conditionNodes?: FlowDesignNodeData[]
  childNode: FlowDesignNodeData | null
}
