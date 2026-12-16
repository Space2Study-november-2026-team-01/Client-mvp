import AccountBalanceIcon from '@mui/icons-material/AccountBalance'
import BiotechIcon from '@mui/icons-material/Biotech'
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined'
import ComputerIcon from '@mui/icons-material/Computer'
import DesignServicesIcon from '@mui/icons-material/DesignServices'
import HistoryEduIcon from '@mui/icons-material/HistoryEdu'
import LanguageIcon from '@mui/icons-material/Language'
import MusicNoteIcon from '@mui/icons-material/MusicNote'
import PaletteIcon from '@mui/icons-material/Palette'
import TagIcon from '@mui/icons-material/Tag'

export const popularCategories = [
  {
    key: 'languages',
    name: 'Languages',
    icon: LanguageIcon,
    color: 'success.600',
    background: 'success.50'
  },
  {
    key: 'mathematics',
    name: 'Mathematics',
    icon: TagIcon,
    color: 'warning.800',
    background: 'warning.50'
  },
  {
    key: 'computerScience',
    name: 'Computer science',
    icon: ComputerIcon,
    color: 'primary.600',
    background: 'primary.100'
  },
  {
    key: 'music',
    name: 'Music',
    icon: MusicNoteIcon,
    color: 'error.800',
    background: 'error.50'
  },
  {
    key: 'design',
    name: 'Design',
    icon: DesignServicesIcon,
    color: 'basic.turquoiseDark',
    background: 'companyBlue'
  },
  {
    key: 'history',
    name: 'History',
    icon: HistoryEduIcon,
    color: 'error.600',
    background: 'error.100'
  },
  {
    key: 'biology',
    name: 'Biology',
    icon: BiotechIcon,
    color: 'primary.600',
    background: 'primary.100'
  },
  {
    key: 'painting',
    name: 'Painting',
    icon: PaletteIcon,
    color: 'success.600',
    background: 'success.50'
  },
  {
    key: 'finances',
    name: 'Finances',
    icon: AccountBalanceIcon,
    color: 'warning.800',
    background: 'warning.50'
  }
]

export const defaultAppearance = {
  icon: CategoryOutlinedIcon,
  color: 'primary.600',
  background: 'primary.100'
}
