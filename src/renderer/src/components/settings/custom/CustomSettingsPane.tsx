import type { GlobalSettings } from '../../../../../shared/settings/global-settings-types'
import { useTranslate } from '@/i18n/use-translate'
import { SettingsSwitchRow } from '../form-controls/SettingsFormControls'
import { SettingsGroup } from '../section-layout/SettingsGroup'

export function CustomSettingsPane({
  settings,
  updateSettings
}: {
  settings: GlobalSettings
  updateSettings: (updates: Partial<GlobalSettings>) => Promise<void>
}): React.JSX.Element {
  const t = useTranslate()
  const titleOnly = settings.sessionListTitleOnly === true
  return (
    <SettingsGroup>
      <SettingsSwitchRow
        label={t('settings.custom.sessionListTitleOnly', 'Session list: titles only')}
        description={t(
          'settings.custom.sessionListTitleOnlyDescription',
          'Hide the message preview under each session in Agent Session History.'
        )}
        checked={titleOnly}
        onChange={() => void updateSettings({ sessionListTitleOnly: !titleOnly })}
      />
    </SettingsGroup>
  )
}
