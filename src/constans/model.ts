/*
 * @Author: linqibin
 * @Date: 2023-05-22 16:08:28
 * @LastEditors: linqibin
 * @LastEditTime: 2023-05-29 11:54:34
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
/**
 * 物模型元素类型
 */
export enum ElementType {
  /** 属性 */
  PROPERTY = 'PROPERTY',
  /** 事件 */
  EVENT = 'EVENT',
  /** 服务 */
  SERVICE = 'SERVICE',
}
/**
 * 物模型
 */
export enum EventType {
  /** 信息 */
  INFO = 'INFO',
  /** 故障 */
  FAULT = 'FAULT',
  /** 告警 */
  ALARM = 'ALARM',
}
/**
 * 物模型服务调用方式
 */
export enum CallType {
  /** 同步 */
  SYNC = 'SYNC',
  /** 异步 */
  ASYNC = 'ASYNC',
}
/**
 * 物模型属性读写类型
 */
export enum AccessMode {
  /** 只读 */
  R = 'R',
  /** 读写 */
  RW = 'RW',
}
/**
 * 数据类型
 */
export enum DataType {
  INT = 'INT',
  FLOAT = 'FLOAT',
  DOUBLE = 'DOUBLE',
  TEXT = 'TEXT',
  DATE = 'DATE',
  ARRAY = 'ARRAY',
  ENUM = 'ENUM',
  BOOL = 'BOOL',
  STRUCT = 'STRUCT',
  RAW = 'RAW',
}
/**
 * 输入类类型
 */
export const SpecsTypeMap = new Set([
  DataType.INT,
  DataType.FLOAT,
  DataType.DOUBLE,
  DataType.TEXT,
  DataType.DATE,
  DataType.ARRAY,
  DataType.RAW,
])
/**
 * 枚举选择类型
 */
export const SpecsListMap = new Set([DataType.ENUM, DataType.BOOL])
