/*
 * @Author: linqibin
 * @Date: 2024-03-28 14:58:46
 * @LastEditors: linqibin
 * @LastEditTime: 2024-08-30 14:22:17
 * @Description:
 *
 * Copyright (c) 2024 by 智慧空间研究院/金地空间科技, All Rights Reserved.
 */
import { useUserStore } from '@store/user'
import styles from './index.vw.module.less'
import { requireImage } from '@/utils/tool'
import { useLinkRes } from '@hooks'
import { useTranslation } from 'react-i18next'
import { useCodeverStore } from '@store/codever'
import cx from 'classnames'

const Welcome: React.FC = () => {
  const { userInfo } = useUserStore()

  const { onLink } = useLinkRes({ hasBi: true })

  const { t } = useTranslation('welcome')

  const codever = useCodeverStore((state) => state.codever)

  return (
    <div className={styles.main}>
      <div className={styles.welcome}>
        <div>
          <div className={cx(styles.logo, { [styles.image]: codever !== 'ZX' })} />
          <div className={styles.title}>{codever !== 'ZX' ? t('title') : t('title2')}</div>
          <div className={styles.tips}>
            <span className={styles.username}>{userInfo.realName}</span>
            {t('tips')}
          </div>
          <a className={styles.button} onClick={() => onLink()}>
            <span className={styles.button_text}>{t('try')}</span>
            <img
              className={styles.button_arrow}
              src={requireImage('@/assets/img/welcome/arrow.png')}
            />
          </a>
        </div>
        <div className={styles.list}>
          <div className={styles.list_item}>
            <img
              className={styles.list_item_icon}
              src={requireImage('@/assets/img/welcome/icon_1.png')}
            />
            <h3 className={styles.list_item_title}>{t('name1')}</h3>
            <p className={styles.list_item_desc}>{t('desc1')}</p>
          </div>
          <div className={styles.list_item}>
            <img
              className={styles.list_item_icon}
              src={requireImage('@/assets/img/welcome/icon_2.png')}
            />
            <h3 className={styles.list_item_title}>{t('name2')}</h3>
            <p className={styles.list_item_desc}>{t('desc2')}</p>
          </div>
          <div className={styles.list_item}>
            <img
              className={styles.list_item_icon}
              src={requireImage('@/assets/img/welcome/icon_3.png')}
            />
            <h3 className={styles.list_item_title}>{t('name3')}</h3>
            <p className={styles.list_item_desc}>{t('desc3')}</p>
          </div>
          <div className={styles.list_item}>
            <img
              className={styles.list_item_icon}
              src={requireImage('@/assets/img/welcome/icon_4.png')}
            />
            <h3 className={styles.list_item_title}>{t('name4')}</h3>
            <p className={styles.list_item_desc}>{t('desc4')}</p>
          </div>
          <div className={styles.list_item}>
            <img
              className={styles.list_item_icon}
              src={requireImage('@/assets/img/welcome/icon_5.png')}
            />
            <h3 className={styles.list_item_title}>{t('name5')}</h3>
            <p className={styles.list_item_desc}>{t('desc5')}</p>
          </div>
        </div>
      </div>
    </div>
  )
}
export default Welcome
