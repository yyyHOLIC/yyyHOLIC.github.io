(() => {
  // Old bookmarks previously opened a separate hardware panel.
  if (location.hash === '#hardware') {
    location.replace('docs/hw.html')
    return
  }

  // Use the bundled painting immediately, and switch only once the 4K file is ready.
  const name = 'Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg'
  const path = '/wikipedia/commons/thumb/e/ea/' + name + '/3840px-' + name
  const image = new Image()
  image.referrerPolicy = 'no-referrer'
  image.fetchPriority = 'high'
  const urls = [
    'assets/starry-4k.jpg',
    'https://upload.wikimedia.org' + path,
    'https://thumb.wikimedia.org' + path,
  ]
  function next() {
    if (urls.length) image.src = urls.shift()
  }
  image.onerror = next
  image.onload = () => {
    if (image.naturalWidth !== 3840 || image.naturalHeight !== 3041) return next()
    document.documentElement.style.setProperty('--painting', 'url("' + image.src + '")')
  }
  next()
})()
