import { NS, dictionaries } from './locales.js'
import { MobileCompanionSettings } from './settings.jsx'

export const inject = ['slots', 'locale', 'remote']

export function apply(ctx) {
  ctx.effect(() => ctx.locale.register(NS, dictionaries()), 'mobile-companion: dictionaries')
  const t = ctx.locale.bind(NS)
  const localeFace = {
    subscribe: listener => ctx.locale.subscribe(listener),
    snapshot: () => ctx.locale.getSnapshot(),
    bind: namespace => ctx.locale.bind(namespace),
  }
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
