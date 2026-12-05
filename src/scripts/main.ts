import { initConsole } from './console'
import { initMenu } from './menu'
import { initNavigation } from './navigation'
import { initLanguagePrefetch } from './prefetch'
import { initProjectPreview } from './project-preview'
import { initTheme } from './theme'
import { initDynamicTime } from './time'

// iOS only applies :active styles on touch when a touchstart listener exists,
// so register an empty one to make pressed states visible on mobile.
document.addEventListener('touchstart', () => {}, { passive: true })

initTheme()
initMenu()
initNavigation()
initDynamicTime()
initLanguagePrefetch()
initProjectPreview()
initConsole()
