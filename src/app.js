import onEvent from './scripts/onEvent.js'
import handler from './scripts/handler.js'
import sounds from './scripts/sounds.js'

// No need to wait for the DOM or for Capacitor: module scripts are deferred and
// the app uses no native plugins from JavaScript.
onEvent('touchstart touchend mousedown mouseup', handler.onTap)
onEvent('click', handler.onClick)
sounds.initAll()
document.querySelector('#app').classList.add('is-visible')
