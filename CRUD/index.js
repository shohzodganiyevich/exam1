let api = axios.create({
  baseURL: "https://686e4789c9090c495388ffea.mockapi.io",
});
let prods = document.querySelector(".prods");

async function getData() {
  let { data } = await api.get("/products");
  console.log(data);
  data.forEach((e) => {
    prods.insertAdjacentHTML(
      "beforeend",
      `    
    <div class="card">
      <img src="${e.image}" alt="image">
      <p>${e.title}</p>
      <p>$${e.price}</p>
    </div>
    `
    );
  });
}
getData();

let title = document.querySelector(".title");
let price = document.querySelector(".price");
let img = document.querySelector(".img");
let btn = document.querySelector(".btn");

async function postData(malumot) {
  let { data } = await api.post("/products", malumot);
  console.log(data);
}

btn.addEventListener("click", (e) => {
  let mal = {
    image: img.value,
    price: price.value,
    title: title.value,
  };
  postData(mal);
});
