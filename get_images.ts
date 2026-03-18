async function getImages() {
  const urls = [
    'https://en.wikipedia.org/wiki/Honda_Click',
    'https://en.wikipedia.org/wiki/Yamaha_NMAX',
    'https://en.wikipedia.org/wiki/Honda_PCX'
  ];
  for (const url of urls) {
    try {
      const res = await fetch(url);
      const text = await res.text();
      const match = text.match(/<meta property="og:image" content="([^"]+)"/);
      console.log(url, match ? match[1] : 'Not found');
    } catch (e) {
      console.error(e);
    }
  }
}
getImages();
