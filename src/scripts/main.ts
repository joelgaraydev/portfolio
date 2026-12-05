import { onPageLoad } from './lifecycle'
import { initMenu } from './menu'
import { initNavigation } from './navigation'
import { initTheme } from './theme'

onPageLoad(() => {
  initTheme()
  initMenu()
  initNavigation()
})
