import { FC } from 'react'
import { TypographyProps } from '@mui/material/Typography'
import { Typography } from '@mui/material'
import { SxProps } from '@mui/system'
import Tooltip from '@mui/material/Tooltip'
import Switch from '@mui/material/Switch'
import Stack from '@mui/material/Stack'
import { defaultStyles } from '~/components/app-content-switcher/AppContentSwitcher.styles'
import { SwitchContent, SwitchOptions } from '~/types'

interface SwitcherProps {
  active: boolean
  ariaLabel?: string
  checkedSide?: 'left' | 'right'
  onChange: () => void
  switchOptions: SwitchOptions
  typographyVariant: TypographyProps['variant']
  styles?: SxProps
}

const AppContentSwitcher: FC<SwitcherProps> = ({
  active,
  ariaLabel,
  checkedSide = 'left',
  onChange,
  switchOptions,
  typographyVariant,
  styles
}) => {
  const renderBlock = (options: SwitchContent | undefined, active: boolean) =>
    options && (
      <Tooltip arrow title={options.tooltip}>
        <Typography
          data-active={active}
          sx={active ? defaultStyles.colorActive : {}}
          variant={typographyVariant}
        >
          {options.text}
        </Typography>
      </Tooltip>
    )

  const leftSelected = checkedSide === 'left' ? active : !active

  return (
    <Stack sx={{ ...defaultStyles.stack, ...styles } as SxProps}>
      {renderBlock(switchOptions.left, leftSelected)}
      <Switch
        checked={active}
        data-testid='switch'
        inputProps={{ 'aria-label': ariaLabel }}
        onChange={onChange}
        sx={defaultStyles.switch}
      />
      {renderBlock(switchOptions.right, !leftSelected)}
    </Stack>
  )
}

export default AppContentSwitcher
