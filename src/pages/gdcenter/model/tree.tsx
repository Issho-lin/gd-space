/*
 * @Author: linqibin
 * @Date: 2023-03-20 11:48:41
 * @LastEditors: linqibin
 * @LastEditTime: 2023-03-20 14:40:06
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Icon, Search } from '@/components'
import { Tree } from 'antd'
import { treeData } from './const'
import styles from './tree.module.less'

const DeviceTree: React.FC = () => {
  return (
    <>
      <div className={styles.search}>
        <Search
          placeholder="设备名称/编号"
          suffix={null}
          prefix={<Icon name="zoom" color="rgba(78, 76, 76, 0.5)" />}
          style={{ width: 194 }}
        />
      </div>
      <Tree className={styles.tree} treeData={treeData} />
    </>
  )
}
export default DeviceTree
