import { Icon } from '@/components'
import cx from 'classnames'
import styles from './list.module.less'
import { useApi } from '@/hooks'
import { useEffect, useState } from 'react'

interface IProps {
  onChange?: (key: string) => void
}

const List: React.FC<IProps> = ({ onChange }) => {
  const {
    Release: { useDayPlayListApi },
  } = useApi('Integration')
  const { getDayPlayTypeList, typeList } = useDayPlayListApi()

  useEffect(() => {
    getDayPlayTypeList()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [active, setActive] = useState<string>()

  useEffect(() => {
    if (typeList.length > 0) {
      setActive(typeList[0].dayId)
    }
  }, [typeList])

  useEffect(() => {
    if (active) {
      onChange?.(active)
    }
  }, [active, onChange])

  // const onDelete = (e: React.MouseEvent<HTMLElement, MouseEvent>, item: typeof typeList[0]) => {
  //   e.stopPropagation()
  //   Modal.confirm({
  //     title: `确定删除播表类型【${item.dayName}】？`,
  //     onOk: () => {
  //       deleteDayPlayType({ id: item.id }, () => {
  //         getDayPlayTypeList().then((res) => {
  //           if (item.dayId !== active || !res?.length) {
  //             return
  //           }
  //           setActive(res[0].dayId)
  //         })
  //       })
  //     },
  //   })
  // }

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>播表类型</h3>
      <ul className={styles.list}>
        {typeList.map((item) => (
          <li
            key={item.dayId}
            onClick={() => setActive(item.dayId)}
            className={cx(styles.list_item, { [styles.active]: active === item.dayId })}
          >
            <span className={styles.list_item_text}>
              <Icon name="qt" />
              &nbsp;{item.dayName}
            </span>
            {/* <Icon type="delete" className={styles.delete} onClick={(e) => onDelete(e, item)} /> */}
          </li>
        ))}
      </ul>
    </div>
  )
}
export default List
