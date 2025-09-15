/*
 * @Author: linqibin
 * @Date: 2024-07-08 15:35:48
 * @LastEditors: linqibin
 * @LastEditTime: 2024-07-08 15:37:06
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
export enum SCENE_STATUS {
  ACTIVE = 1,
  STOP = 0,
}
export const SCENE_STATUS_MAP = new Map([
  [SCENE_STATUS.ACTIVE, '启用'],
  [SCENE_STATUS.STOP, '停用'],
])
