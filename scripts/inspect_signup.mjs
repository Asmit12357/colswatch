async function main() {
  const res = await fetch('https://api.data.gov/signup/');
  const text = await res.text();
  console.log('Signup text length:', text.length);
  const forms = [...text.matchAll(/<form[\s\S]*?<\/form>/gi)].map(m => m[0]);
  console.log('Forms found:', forms.length);
  if (forms.length > 0) {
    console.log(forms[0].slice(0, 1000));
  } else {
    // Find script or iframe
    console.log(text.slice(0, 1000));
  }
}
main();
