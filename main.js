import "bootstrap/dist/css/bootstrap.min.css";
import "./style.css";
import * as bootstrap from "bootstrap";

let userInput = document.querySelector("#userChoosen");
const citySelectForm = document.querySelector("#citySelectForm");
const myModalAlternative = new bootstrap.Modal("#SelectModal");
const bgImageDiv = document.querySelector("#bgImage");
const MainDiv = document.querySelector("#MainImage");
const iconFill = document.querySelector("#logo");
const navbar = document.querySelector("#navbar");
let userCity;
const CityInfoURL = "https://geocoding-api.open-meteo.com/v1/search";
const forecast = "https://api.open-meteo.com/v1/forecast";

let getCityData = async function () {
  let currentCity = getCookie("currentCity");
  let longitude;
  let latitude;

  if (!userInput.value) {
    userCity = currentCity;
    userInput.value = userCity;
  } else {
    userCity = userInput.value;
  }

  if (!userCity) {
    return;
  }

  const response = await fetch(CityInfoURL + `?name=${userCity}&count=1`);
  let data = await response.json();
  data = data.results[0];

  longitude = data.longitude;
  latitude = data.latitude;

  const response2 = await fetch(
    forecast +
      `?latitude=${latitude}&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,wind_speed_10m`,
  );
  const data2 = await response2.json();
  try {
    if (
      data2.current.apparent_temperature > 22 &&
      data2.current.wind_speed_10m <= 15
    ) {
      MainDiv.classList.remove("bg-danger-subtle");
      MainDiv.classList.add("bg-warning-subtle");
      bgImageDiv.innerHTML = `
      <span><b>City:</b> ${userCity}</span>
      <br>
      <span ><b>temperature:</b> ${data2.current.apparent_temperature} C</span>
      <br>
      <span> <b>Wind speed: </b> ${data2.current.wind_speed_10m} Km/h</span>
      
      <img src="images/yes.png" class="img-fluid" alt="">`;
    } else {
      MainDiv.classList.add("bg-danger-subtle");
      MainDiv.classList.remove("bg-warning-subtle");
      bgImageDiv.innerHTML = `
      <span><b>City:</b> ${userCity}</span>
      <br>
      <span><b>temperature:</b> ${data2.current.apparent_temperature} C</span>
      <br>
      <span> <b>Wind speed: </b> ${data2.current.wind_speed_10m} Km/h</span>
      
      <img src="images/no.png" class="img-fluid" alt="">`;
    }
  } catch (error) {
    console.error("خطا در پردازش شهر ", error);
    bgImageDiv.innerHTML = `<span> خطا در پردازش شهر! لطفا مجدد تلاش کنید</span>`;
  }
};

citySelectForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  await getCityData();
  setCookie("currentCity", userCity);
  myModalAlternative.hide();
});
let setBtnThemeIcon = function () {};
const themetn = document.querySelector("#theme_change");
themetn.addEventListener("click", () => {
  const htmlElement = document.documentElement;
  const currentTheme = htmlElement.getAttribute("data-bs-theme");

  if (currentTheme === "dark") {
    htmlElement.setAttribute("data-bs-theme", "light");
    themetn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M2.02911 12.42C2.38911 17.57 6.75911 21.76 11.9891 21.99C15.6791 22.15 18.9791 20.43 20.9591 17.72C21.7791 16.61 21.3391 15.87 19.9691 16.12C19.2991 16.24 18.6091 16.29 17.8891 16.26C12.9991 16.06 8.99911 11.97 8.97911 7.13996C8.96911 5.83996 9.23911 4.60996 9.72911 3.48996C10.2691 2.24996 9.61911 1.65996 8.36911 2.18996C4.40911 3.85996 1.69911 7.84996 2.02911 12.42Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    iconFill.setAttribute("fill", "#000000");
    navbar.classList.remove("bg-dark");
    navbar.classList.add(" bg-light");
  } else {
    htmlElement.setAttribute("data-bs-theme", "dark");
    themetn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 18.5C15.5899 18.5 18.5 15.5899 18.5 12C18.5 8.41015 15.5899 5.5 12 5.5C8.41015 5.5 5.5 8.41015 5.5 12C5.5 15.5899 8.41015 18.5 12 18.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.14 19.14L19.01 19.01M19.01 4.99L19.14 4.86L19.01 4.99ZM4.86 19.14L4.99 19.01L4.86 19.14ZM12 2.08V2V2.08ZM12 22V21.92V22ZM2.08 12H2H2.08ZM22 12H21.92H22ZM4.99 4.99L4.86 4.86L4.99 4.99Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    iconFill.setAttribute("fill", "#fff8f8");
    navbar.classList.remove("bg-light");
    navbar.classList.add("bg-dark");
  }
});

function setCookie(name, value, expires, path) {
  value = escape(value);

  if (!expires) {
    let now = new Date();
    now.setMonth(now.getMonth() + 1);
    expires = now.toUTCString();
  }
  if (path) {
    path = ";path=" + path;
  }

  document.cookie = name + "=" + value + ";expires=" + expires + path;
}

function getCookie(name) {
  let value = document.cookie;
  let cookieStartsAt = value.indexOf(" " + name + "=");
  if (cookieStartsAt == -1) {
    cookieStartsAt = value.indexOf(name + "=");
  }
  if (cookieStartsAt == -1) {
    value = null;
  } else {
    cookieStartsAt = value.indexOf("=", cookieStartsAt) + 1;
    let cookieEndsAt = value.indexOf(";", cookieStartsAt);
    if (cookieEndsAt == -1) {
      cookieEndsAt = value.length;
    }
    value = unescape(value.substring(cookieStartsAt, cookieEndsAt));
  }
  return value;
}

window.addEventListener("load", async () => {
  const theme = window.matchMedia("(prefers-color-scheme: dark)").matches
    ? "dark"
    : "light";
  await document.documentElement.setAttribute("data-bs-theme", theme);
  const htmlElement = document.documentElement;
  const currentTheme = htmlElement.getAttribute("data-bs-theme");

  if (currentTheme === "dark") {
    themetn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M12 18.5C15.5899 18.5 18.5 15.5899 18.5 12C18.5 8.41015 15.5899 5.5 12 5.5C8.41015 5.5 5.5 8.41015 5.5 12C5.5 15.5899 8.41015 18.5 12 18.5Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/><path d="M19.14 19.14L19.01 19.01M19.01 4.99L19.14 4.86L19.01 4.99ZM4.86 19.14L4.99 19.01L4.86 19.14ZM12 2.08V2V2.08ZM12 22V21.92V22ZM2.08 12H2H2.08ZM22 12H21.92H22ZM4.99 4.99L4.86 4.86L4.99 4.99Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    iconFill.setAttribute("fill", "#fff8f8");
    navbar.classList.remove("bg-light");
    navbar.classList.add("bg-dark");
  } else {
    themetn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none"><path d="M2.02911 12.42C2.38911 17.57 6.75911 21.76 11.9891 21.99C15.6791 22.15 18.9791 20.43 20.9591 17.72C21.7791 16.61 21.3391 15.87 19.9691 16.12C19.2991 16.24 18.6091 16.29 17.8891 16.26C12.9991 16.06 8.99911 11.97 8.97911 7.13996C8.96911 5.83996 9.23911 4.60996 9.72911 3.48996C10.2691 2.24996 9.61911 1.65996 8.36911 2.18996C4.40911 3.85996 1.69911 7.84996 2.02911 12.42Z" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    iconFill.setAttribute("fill", "#000000");
    navbar.classList.remove("bg-dark");
    navbar.classList.add(" bg-light");
  }
  getCityData();
});
