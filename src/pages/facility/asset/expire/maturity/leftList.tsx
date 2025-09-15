/*
 * @Author: linqibin
 * @Date: 2023-06-16 08:53:26
 * @LastEditors: linqibin
 * @LastEditTime: 2024-02-23 17:59:11
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { FuncButton, Icon, Modal, TdWithCopy } from '@/components'
import { useEffect, useState } from 'react'
import cx from 'classnames'
// import { history } from 'umi'
import styles from './leftList.module.less'
import { useApi } from '@/hooks'
import { useNavigate } from 'react-router-dom'

interface IP {
  onChange?: (id: number) => void
}

const LeftList: React.FC<IP> = ({ onChange }) => {
  const [active, setActive] = useState(0)

  const {
    AssetExpire: { useAssetExpireApi },
  } = useApi('Facility')
  const { fetchAssetExpireConfigList, assetExpireConfigList, deleteAssetExpireConfig } =
    useAssetExpireApi()

  const navigate = useNavigate()

  useEffect(() => {
    fetchAssetExpireConfigList()
  }, [fetchAssetExpireConfigList])

  useEffect(() => {
    if (assetExpireConfigList.length > 0) {
      setActive(assetExpireConfigList[0].id)
    }
  }, [assetExpireConfigList])

  useEffect(() => {
    if (!active) {
      return
    }
    onChange?.(active)
  }, [active, onChange])

  const onEdit = (id: number) => {
    navigate(location.pathname + '/1?id=' + id)
  }

  const [modal, contextHolder] = Modal.useModal()

  const onDelete = (item: (typeof assetExpireConfigList)[0]) => {
    modal.confirm({
      content: `确认删除场景【${item.sceneName}】吗？`,
      centered: true,
      onOk: () => {
        console.log(item.id)
        deleteAssetExpireConfig(
          {
            id: item.id,
          },
          () => {
            fetchAssetExpireConfigList()
          },
        )
      },
    })
  }

  return (
    <div className={styles['left-list']}>
      <div className={styles.all}>
        <span>场景</span>
        <FuncButton
          code={['add']}
          render={{
            add: (
              <a className={styles.add} onClick={() => navigate(location.pathname + '/1')}>
                <Icon name="add" />
              </a>
            ),
          }}
        />
      </div>
      <ul className={styles.list}>
        {assetExpireConfigList.map((item) => {
          return (
            <li
              key={item.id}
              onClick={() => setActive(item.id)}
              className={cx(styles['list-item'], { [styles.active]: active === item.id })}
            >
              <div className={styles.name}>
                <TdWithCopy>{item.sceneName}</TdWithCopy>
              </div>
              <FuncButton
                code={['edit', 'delete']}
                render={{
                  edit: <Icon name="edit2" onClick={() => onEdit(item.id)} color="#ffffff" />,
                  delete: <Icon name="delete" onClick={() => onDelete(item)} color="#ffffff" />,
                }}
              />
            </li>
          )
        })}
      </ul>
      {contextHolder}
    </div>
  )
}
export default LeftList
