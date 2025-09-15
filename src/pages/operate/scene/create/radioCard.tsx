import { Icon } from '@/components'
import cx from 'classnames'
import { createContext, useContext, useEffect, useState } from 'react'
import styles from './radioCard.module.less'

interface ICtx {
  value?: React.Key | boolean
  onChange?: (v: React.Key | boolean) => void
}

const GroupContext = createContext<ICtx>({})

interface IGP {
  value?: React.Key | boolean
  onChange?: (v: React.Key | boolean) => void
  children?: React.ReactNode
}

const RadioCardGroup: React.FC<IGP> = ({ children, value, onChange }) => {
  return (
    <div className={styles['radio-card-group']}>
      <GroupContext.Provider value={{ value, onChange }}>{children}</GroupContext.Provider>
    </div>
  )
}

export interface IP {
  checked?: boolean
  value?: React.Key | boolean
  onChange?: (v?: React.Key | boolean) => void
  children?: React.ReactNode
}

const RadioCard: React.FC<IP> & { Group: React.FC<IGP> } = ({
  children,
  checked,
  value,
  onChange,
}) => {
  const { value: groupValue, onChange: onGroupChange } = useContext(GroupContext)
  const [active, setActive] = useState<boolean>()
  const onClick = () => {
    if (value === undefined) {
      setActive(true)
      return
    }
    setActive(true)
    onChange?.(value)
    onGroupChange?.(value)
  }

  useEffect(() => {
    if (groupValue === undefined) {
      return
    }
    setActive(groupValue === value)
  }, [groupValue, value])
  return (
    <div
      onClick={onClick}
      className={cx(styles['radio-card'], {
        [styles.active]: checked === undefined ? active : checked,
      })}
    >
      {children}
      <span
        className={styles.icon}
        style={{ display: (checked === undefined ? active : checked) ? 'block' : 'none' }}
      >
        <Icon name="confirm" color="#fff" size={2} />
      </span>
    </div>
  )
}

RadioCard.Group = RadioCardGroup

export default RadioCard
