import { NS, dictionaries } from './locales.js'
import { MobileCompanionSettings } from './settings.jsx'
import { registerServiceWorker, shouldRegisterServiceWorker } from './push.js'
import { ZCODE_PANEL_ID, ZCodePage, ZCodePanelIcon } from './zcode.jsx'

export const inject = ['slots', 'locale', 'remote', 'layout']

export function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, dictionaries()), 'mobile-companion: dictionaries')
  if (shouldRegisterServiceWorker()) {
    void registerServiceWorker().catch(() => {})
  }
  const t = ctx.locale.bind(NS)
  const localeFace = {
    subscribe: listener => ctx.locale.subscribe(listener),
    snapshot: () => ctx.locale.getSnapshot(),
    bind: namespace => ctx.locale.bind(namespace),
  }
  const panelInfo = ctx.layout.panelInfo
  ctx.slots.inject('main', () => ctx.slots.register({
    name: 'main',
    key: ZCODE_PANEL_ID,
    locale: NS,
    inject: () => ({ locale: localeFace, panelInfo }),
  }, ZCodePage))
  ctx.slots.inject('sidebar.panellist', () => ctx.slots.register({
    name: 'sidebar.panellist',
    id: ZCODE_PANEL_ID,
    order: 1,
    label: () => t('zcode.nav'),
    locale: NS,
  }, ZCodePanelIcon))
  ctx.inject(['remote.remoteConnection'], (scope) => {
    scope.slots.inject('settings.section', () => scope.slots.register({
      name: 'settings.section',
      id: 'mobile-companion',
      order: 30,
      label: () => t('settings.nav'),
      inject: () => ({ remote: scope.remote.remoteConnection, locale: localeFace }),
    }, MobileCompanionSettings))
  })
}
