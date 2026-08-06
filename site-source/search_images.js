const https = require('https');

https.get('https://unsplash.com/napi/search/photos?query=cargo%20plane&per_page=5', {
  headers: {
    'User-Agent': 'Mozilla/5.0'
  }
}, (res) => {
  let data = '';
  res.on('data', (chunk) => { data += chunk; });
  res.on('end', () => {
    try {
      const json = JSON.parse(data);
      json.results.forEach(img => {
        console.log(`ID: ${img.id}, Alt: ${img.alt_description}`);
      });
    } catch (e) {
      console.log('Parse error', e.message);
    }
  });
}).on('error', (err) => {
  console.log('Error: ' + err.message);
});