/*
 * @Author: linqibin
 * @Date: 2022-08-22 17:09:49
 * @LastEditors: linqibin
 * @LastEditTime: 2024-01-11 14:15:08
 * @Description: indexdb
 *
 * Copyright (c) 2022 by 研发中心/金地楼宇, All Rights Reserved.
 */
type DBConfType = {
  dbName: string
  options?: IDBObjectStoreParameters
}

export default class DB {
  private db: IDBDatabase | null = null
  private dbName: string = ''
  // private storeName: string = ''
  private options: IDBObjectStoreParameters = { autoIncrement: true }
  constructor(props: DBConfType) {
    this.dbName = props.dbName
    // this.storeName = props.storeName
    if (props.options) {
      this.options = props.options
    }
  }
  public open(storeNames: string[]) {
    return new Promise((resolve) => {
      // 建表并打开
      const req = window.indexedDB.open(this.dbName, 2022)
      req.onsuccess = (evt: Event) => {
        const target = evt.target as IDBOpenDBRequest
        this.db = target.result
        resolve(this.db)
      }
      req.onupgradeneeded = (evt: Event) => {
        const target = evt.target as IDBOpenDBRequest
        this.db = target.result
        for (const storeName of storeNames) {
          if (!this.db.objectStoreNames.contains(storeName)) {
            this.db.createObjectStore(storeName, this.options)
          }
        }
      }
    })
  }
  private getStore(storeName: string) {
    if (!this.db) {
      return
    }
    return this.db?.transaction([storeName], 'readwrite').objectStore(storeName)
  }
  public add(storeName: string, data: any, key?: IDBValidKey) {
    // 新增
    return new Promise((resolve, reject) => {
      const store = this.getStore(storeName)
      console.log(store)
      if (!store) {
        return
      }
      const req = store.add(data, key)
      req.onsuccess = (evt) => {
        resolve(evt)
      }
      req.onerror = (evt) => {
        // @ts-ignore
        reject(new Error(evt.target.error))
      }
    })
  }
  public put(storeName: string, data: any, key?: IDBValidKey) {
    // 更新
    return new Promise((resolve, reject) => {
      const store = this.getStore(storeName)
      if (!store) {
        return
      }
      const req = store.put(data, key) // 坑：设置了内联主键（keyPath）就不可以使用put的第二个参数
      req.onsuccess = (evt) => {
        resolve(evt)
      }
      req.onerror = (evt) => {
        // @ts-ignore
        reject(new Error(evt.target.error))
      }
    })
  }
  public get(storeName: string, query?: IDBValidKey | IDBKeyRange) {
    // 查找
    return new Promise((resolve, reject) => {
      const store = this.getStore(storeName)
      if (!store) {
        return
      }
      const req = query ? store.get(query) : store.getAll()
      req.onsuccess = () => {
        resolve(req.result)
      }
      req.onerror = (evt) => {
        // @ts-ignore
        reject(new Error(evt.target.error))
      }
    })
  }
  public delete(storeName: string, query: IDBValidKey | IDBKeyRange) {
    // 删除
    return new Promise((resolve, reject) => {
      const store = this.getStore(storeName)
      if (!store) {
        return
      }
      const req = store.delete(query)
      req.onsuccess = (evt) => {
        resolve(evt)
      }
      req.onerror = (evt) => {
        // @ts-ignore
        reject(new Error(evt.target.error))
      }
    })
  }
  public clear(storeName: string) {
    return new Promise((resolve) => {
      const store = this.getStore(storeName)
      if (!store) {
        return
      }
      const req = store.clear()
      req.onsuccess = (evt) => {
        resolve(evt)
      }
      req.onerror = (evt) => {
        // @ts-ignore
        reject(new Error(evt.target.error))
      }
    })
  }
}
