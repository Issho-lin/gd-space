import { useParams } from 'react-router-dom'
import { WITH_TYPE_TREE_SET } from '../const'
import Main from '@/layouts/main'
import MainWithFixedLeft from '@/layouts/withFixedLeft'
import Tree from './tree'

interface IProps {
  children?: React.ReactNode
  typeCode?: string
  onChangeTypeCode?: (v: string) => void
}

const Layout: React.FC<IProps> = ({ children, typeCode, onChangeTypeCode }) => {
  const params = useParams<{ subCategoryId: string }>()
  if (WITH_TYPE_TREE_SET.has(params.subCategoryId as string)) {
    return (
      <MainWithFixedLeft tree={<Tree value={typeCode} onChange={onChangeTypeCode} />}>
        {children}
      </MainWithFixedLeft>
    )
  }
  return <Main>{children}</Main>
}
export default Layout
