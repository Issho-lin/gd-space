/*
 * @Author: linqibin
 * @Date: 2021-11-29 09:20:44
 * @LastEditors: linqibin
 * @LastEditTime: 2022-02-10 09:19:34
 * @Description:
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
export type KeyType = string | number
export type EventType =
  | React.ChangeEvent<HTMLInputElement>
  | React.MouseEvent<HTMLElement, MouseEvent>
  | React.KeyboardEvent<HTMLInputElement>
