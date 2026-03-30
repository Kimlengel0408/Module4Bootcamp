// Exercise 2
const data = [
  { name: "bob", age: 23 },
  { name: "alice", age: 39 },
];

// Exercise 3
const artist = {
  name: "Van Gogh",
  portfolio: [
    {
      title: "portrait",
      url: "https://collectionapi.metmuseum.org/api/collection/v1/iiif/436532/1671316/main-image",
    },
    {
      title: "sky",
      url: "https://mymodernmet.com/wp/wp-content/uploads/2020/11/White-house-night-van-goh-worldwide-2.jpg",
    },
  ],
};

function addCard(name, age) {
  // clone the template
  const template = document
    .getElementById("card-template")
    .content.cloneNode(true);
  // populate the template
  template.querySelector(".card-title").innerText = name;
  template.querySelector(".card-text").innerText = age;
  // include the populated template into the page
  document.querySelector("#card-list").appendChild(template);
};

data.forEach((datum) => {
    addCard(datum.name, datum.age);
});

artist.portfolio.forEach((datum) => {
    const title = `${artist.name}'s ${datum.title}`;
    addCard(title, datum.url);
});