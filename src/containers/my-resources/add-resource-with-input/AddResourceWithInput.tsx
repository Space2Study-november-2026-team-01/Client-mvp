import {
  useState,
  useRef,
  ChangeEvent,
  FC,
  MutableRefObject,
  ReactElement,
  Dispatch,
  SetStateAction
} from 'react'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import SearchIcon from '@mui/icons-material/Search'
import AddIcon from '@mui/icons-material/Add'
import Box from '@mui/material/Box'
import { Theme } from '@mui/material'
import { SystemStyleObject } from '@mui/system'

import { useDebounce } from '~/hooks/use-debounce'
import AppButton from '~/components/app-button/AppButton'
import InputWithIcon from '~/components/input-with-icon/InputWithIcon'
import FilterSelector from '~/components/filter-selector/FilterSelector'

import { styles } from '~/containers/my-resources/add-resource-with-input/AddResourceWithInput.styles'
import { CategoryNameInterface, ServiceFunction } from '~/types'
import { ResourceService } from '~/services/resource-service'

interface AddResourceWithInputProps {
  btnText?: string
  fetchData: () => Promise<void>
  link?: string
  searchRef: MutableRefObject<string>
  button?: ReactElement
  showAddButton?: boolean
  searchFirst?: boolean
  searchPlaceholder?: string
  categoryService?: ServiceFunction<CategoryNameInterface[]>
  filterSx?:
    SystemStyleObject<Theme> | ((theme: Theme) => SystemStyleObject<Theme>)
  selectedItems?: string[]
  setItems?: Dispatch<SetStateAction<string[]>>
}

const AddResourceWithInput: FC<AddResourceWithInputProps> = ({
  btnText,
  fetchData,
  link,
  searchRef,
  button,
  showAddButton = true,
  searchFirst = false,
  searchPlaceholder = 'common.search',
  categoryService = ResourceService.getResourcesCategoriesNames,
  filterSx = {},
  selectedItems,
  setItems
}) => {
  const { t } = useTranslation()
  const [searchInput, setSearchInput] = useState<string>('')
  const currentSearch = useRef('')
  const latestFetchData = useRef(fetchData)
  latestFetchData.current = fetchData

  const debounceOnChange = useDebounce((text: string) => {
    if (text !== currentSearch.current) return
    searchRef.current = text
    void latestFetchData.current()
  })

  const onChange = (e: ChangeEvent<HTMLInputElement>) => {
    currentSearch.current = e.target.value
    setSearchInput(e.target.value)
    debounceOnChange(e.target.value)
  }

  const onClear = () => {
    currentSearch.current = ''
    setSearchInput('')
    searchRef.current = ''
    void fetchData()
  }

  const filter = selectedItems && setItems && (
    <FilterSelector<CategoryNameInterface>
      key='filter'
      position={'right'}
      selectedItems={selectedItems}
      service={categoryService}
      setSelectedItems={setItems}
      showNoneProperty
      title={t('myResourcesPage.categories.category')}
      valueField={'name'}
    />
  )

  const search = (
    <InputWithIcon
      endAdornment={<SearchIcon sx={styles.searchIcon} />}
      key='search'
      onChange={onChange}
      onClear={onClear}
      placeholder={t(searchPlaceholder)}
      sx={styles.input}
      value={searchInput}
    />
  )

  return (
    <Box sx={styles.container}>
      {showAddButton &&
        (!button ? (
          <AppButton component={Link} to={link}>
            {btnText && t(btnText)}
            <AddIcon sx={styles.addIcon} />
          </AppButton>
        ) : (
          button
        ))}
      <Box
        sx={[
          styles.filterWithInput,
          !showAddButton && styles.filterWithInputOnly,
          filterSx
        ]}
      >
        {searchFirst ? [search, filter] : [filter, search]}
      </Box>
    </Box>
  )
}

export default AddResourceWithInput
