const {chromium}=require('playwright-core');
(async()=>{
const browser=await chromium.launch({channel:'chrome',headless:true});
try{
for(const width of [1440,390]){
 const page=await browser.newPage({viewport:{width,height:900},reducedMotion:'reduce'});
 page.on('pageerror',console.error);
 await page.goto('http://127.0.0.1:3000',{waitUntil:'networkidle'});
 console.log(width,await page.title(),await page.evaluate(()=>[document.documentElement.scrollWidth,document.querySelectorAll('section').length]));
 await page.screenshot({path:'test'+width+'.png'});
 if(width<800)await page.click('header button',{timeout:4000});
 await page.click('nav a[href="#trayectoria"]',{timeout:4000});
 console.log(page.url(),(await page.request.get('http://127.0.0.1:3000/cv-alex-morcillo.pdf')).status(),await page.locator('form').evaluate(f=>f.checkValidity()));
}
}finally{await browser.close()}
})();

