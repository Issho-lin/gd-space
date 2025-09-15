/*
 * @Author: linqibin
 * @Date: 2023-05-18 08:47:35
 * @LastEditors: linqibin
 * @LastEditTime: 2024-11-05 10:48:26
 * @Description:
 *
 * Copyright (c) 2023 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useEffect, useState, createContext, useContext, useMemo } from 'react'
import cx from 'classnames'
import { Icon } from '@/components'
import styles from './CheckCard.module.less'

interface ICtx {
  value?: React.Key[]
  onChange?: (name: React.Key, v: React.Key) => void
}

const GroupContext = createContext<ICtx>({ value: [] })

interface IGP {
  value?: React.Key[]
  onChange?: (v: React.Key[], item: React.Key) => void
  children?: React.ReactNode
}

const CheckCardGroup: React.FC<IGP> = ({ children, value = [], onChange }) => {
  const onItemChange = (name: React.Key, v: React.Key) => {
    console.log(name)
    if (v === undefined) {
      onChange?.(
        value.filter((item) => item !== name),
        name,
      )
    } else {
      onChange?.([...value, v], name)
    }
  }
  return (
    <div className={styles['check-card-group']}>
      <GroupContext.Provider value={{ value, onChange: onItemChange }}>
        {children}
      </GroupContext.Provider>
    </div>
  )
}

interface IP {
  checked?: boolean
  value?: React.Key | boolean
  onChange?: (v?: React.Key | boolean) => void
  children?: React.ReactNode
  style?: React.CSSProperties
  iconStyle?: React.CSSProperties
}

const CheckCard: React.FC<IP> & { Group: React.FC<IGP> } = ({
  checked,
  value,
  children,
  onChange,
  style,
  iconStyle,
}) => {
  const { value: groupValue, onChange: onGroupChange } = useContext(GroupContext)
  const [active, setActive] = useState<React.Key | boolean>()
  const onClick = (pre: typeof active) => {
    if (value === undefined) {
      setActive(!pre)
      onChange?.(!pre)
      return
    }
    const cur = pre === value ? undefined : value
    setActive(cur)
    onChange?.(cur)
    //   @ts-ignore
    onGroupChange?.(value, cur)
  }
  useEffect(() => {
    if (!groupValue) {
      return
    }
    setActive(() => {
      return groupValue.find((item) => item === value)
    })
  }, [groupValue, value])

  const isChecked = useMemo(() => {
    return checked === undefined ? (value !== undefined ? active === value : active) : checked
  }, [active, checked, value])

  return (
    <div
      className={cx(styles['check-card'], {
        [styles.active]: isChecked,
      })}
      style={style}
      onClick={() => onClick(checked === undefined ? active : checked)}
    >
      {children}

      <span className={styles.icon} style={{ display: isChecked ? 'block' : 'none', ...iconStyle }}>
        <Icon name="confirm" size={2} color="#ffffff" />
      </span>
    </div>
  )
}

CheckCard.Group = CheckCardGroup

export default CheckCard
