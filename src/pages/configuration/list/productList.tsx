import { Loading } from '@components'
import styles from './productList.module.less'
import { useApi } from '@hooks'
import { useEffect } from 'react'
import cx from 'classnames'

interface IProps {
  value?: number
  onChange?: (v: number) => void
}

const ProductList: React.FC<IProps> = ({ value, onChange }) => {
  const { useConfigurationApi } = useApi('Configuration')
  const { getAllProductSubCategory, productSubCategoryList, productSubCategoryLoading } =
    useConfigurationApi()

  useEffect(() => {
    getAllProductSubCategory()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  useEffect(() => {
    if (productSubCategoryList?.length) {
      onChange?.(productSubCategoryList[0].categoryId)
    }
  }, [onChange, productSubCategoryList])

  return (
    <div>
      <ul className={styles.list}>
        {productSubCategoryList?.map((item) => (
          <li
            className={cx(styles['list-item'], {
              [styles.active]: value === item.categoryId,
            })}
            key={item.categoryId}
            onClick={() => onChange?.(item.categoryId)}
          >
            {item.categoryName}
          </li>
        ))}
      </ul>
      <Loading show={productSubCategoryLoading} />
    </div>
  )
}
export default ProductList
