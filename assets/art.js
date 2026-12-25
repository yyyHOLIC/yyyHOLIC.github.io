// Keep the low-resolution painting visible until a complete image is available.
(() => {
  const file = 'Van_Gogh_-_Starry_Night_-_Google_Art_Project.jpg'
  const base = '/wikipedia/commons/thumb/e/ea/' + file + '/'
  const urls = [
    'assets/starry-night.jpg',
    'https://upload.wikimedia.org' + base + '1920px-' + file,
    'https://thumb.wikimedia.org' + base + '1280px-' + file,
  ]
  const image = new Image()
  image.referrerPolicy = 'no-referrer'
  image.fetchPriority = 'high'
  function next() {
    if (urls.length) image.src = urls.shift()
  }
  image.onerror = next
  image.onload = () => {
    const ratio = image.naturalHeight / image.naturalWidth
    if (image.naturalWidth < 1200 || ratio < .785 || ratio > .8) return next()
    document.documentElement.style.setProperty('--painting', 'url("' + image.src + '")')
  }
  next()
})()
