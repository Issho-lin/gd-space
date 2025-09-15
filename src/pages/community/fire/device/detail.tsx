/*
 * @Author: linqibin
 * @Date: 2022-12-21 16:30:27
 * @LastEditors: liuyue
 * @LastEditTime: 2022-12-22 15:07:08
 * @Description:
 *
 * Copyright (c) 2022 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { Drawer, SubTitle } from '@/components'
import chunk from 'lodash/chunk'
import { useMemo } from 'react'
import { DeviceStatusSpan } from './status'
import styles from './detail.module.less'

interface IP {
  data: {
    label: string
    value: string | number
  }[]
  visible: boolean
  onClose: () => void
}

const DeviceDetail: React.FC<IP> = ({ data, visible, onClose }) => {
  const chunks = useMemo(() => {
    return chunk(data, 3)
  }, [data])
  return (
    <Drawer visible={visible} width={830} title="返回" onClose={onClose}>
      <SubTitle style={{ marginTop: 62 }}>详情</SubTitle>
      <ul className={styles.list}>
        {chunks.map((item, index) => (
          // eslint-disable-next-line react/no-array-index-key
          <li key={index} className={styles['list-row']}>
            {item.map((it, idx) => (
              // eslint-disable-next-line react/no-array-index-key
              <div key={idx} className={styles['list-col']}>
                <span className={styles['list-label']}>{it.label}：</span>
                {it.label === '设备状态' ? (
                  it.value ? (
                    <DeviceStatusSpan status={it.value as number} />
                  ) : (
                    <span className={styles['list-value']}>--</span>
                  )
                ) : (
                  <span className={styles['list-value']}>{it.value || '--'}</span>
                )}
              </div>
            ))}
          </li>
        ))}
      </ul>
    </Drawer>
  )
}
export default DeviceDetail
