async function main() {
  const res = await fetch('https://collegescorecard.ed.gov/_nuxt/BT-pvIrW.js');
  const text = await res.text();
  const index = text.indexOf('/v1/schools');
  if (index !== -1) {
    console.log('Found /v1/schools at:', index);
    console.log(text.slice(Math.max(0, index - 200), index + 300));
  } else {
    console.log('Not found /v1/schools');
    const apiIndex = text.indexOf('api.data.gov');
    console.log('api.data.gov index:', apiIndex);
    if (apiIndex !== -1) {
      console.log(text.slice(Math.max(0, apiIndex - 100), apiIndex + 200));
    }
  }
}
main();
