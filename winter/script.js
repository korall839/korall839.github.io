const url_ip = new URL('https://ipwho.is/');

const text_page = await (await fetch(url_ip)).json();

const contru = document.getElementById("gorod");

contru.textContent=text_page.country

const url_winter = new URL('https://api.open-meteo.com/v1/forecast');

url_winter.searchParams.set('latitude',text_page.latitude);
url_winter.searchParams.set('longitude',text_page.longitude);
url_winter.searchParams.set('current', 'temperature_2m,surface_pressure,precipitation');
url_winter.searchParams.set('timezone', 'auto');

const data=await (await fetch(url_winter)).json();

const temperotur=document.getElementById("temperotur");
const osadki=document.getElementById("osadki");
const davlenie=document.getElementById("davlenie");

temperotur.textContent=data.current.temperature_2m;
osadki.textContent=data.current.precipitation;
davlenie.textContent=data.current.surface_pressure;