export default function onEvent(name, listener) {
  // Several events can be given separated by spaces
  if (/\s/.test(name)) {
    let names = name.split(' ')
    names.forEach((i) => {
      // Touch listeners on document are passive by default, and a passive
      // listener cannot call preventDefault (see handler.onTap).
      document.addEventListener(i, listener, { passive: false })
    })
  } else {
    document.addEventListener(name, listener, false)
  }
}
