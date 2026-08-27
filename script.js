const wardrobe = [];

const uploadInput = document.getElementById("clothing-upload");
const categoryInput = document.getElementById("category");
const nameInput = document.getElementById("clothing-name");

const wardrobeGrid = document.getElementById("wardrobe-grid");
const clothingCount = document.getElementById("clothing-count");

const generateButton = document.getElementById("generate-button");
const tryAgainButton = document.getElementById("try-again-button");

const outfitTitle = document.getElementById("outfit-title");
const outfitDescription = document.getElementById("outfit-description");
const outfitList = document.getElementById("outfit-list");

const scoreElement = document.getElementById("score");
const styleTip = document.getElementById("style-tip");

const topLayer = document.getElementById("top-layer");
const bottomLayer = document.getElementById("bottom-layer");
const outerwearLayer = document.getElementById("outerwear-layer");
const shoesLayer = document.getElementById("shoes-layer");

let currentMode = "school";


/* -------------------------
   FILE UPLOAD
-------------------------- */

uploadInput.addEventListener("change", function () {

  const files = [...this.files];

  files.forEach((file, index) => {

    const reader = new FileReader();

    reader.onload = function (event) {

      let clothingName = nameInput.value.trim();

      if (!clothingName) {
        clothingName =
          `${categoryInput.value} ${wardrobe.length + 1}`;
      }

      // Multiple uploaded files get unique names
      if (files.length > 1) {
        clothingName =
          `${clothingName} ${index + 1}`;
      }

      const clothingItem = {
        id: Date.now() + index,
        name: clothingName,
        category: categoryInput.value,
        image: event.target.result
      };

      wardrobe.push(clothingItem);

      renderWardrobe();

    };

    reader.readAsDataURL(file);

  });


  nameInput.value = "";
  uploadInput.value = "";

});


/* -------------------------
   RENDER WARDROBE
-------------------------- */

function renderWardrobe() {

  clothingCount.textContent =
    `${wardrobe.length} ${wardrobe.length === 1 ? "item" : "items"}`;


  if (wardrobe.length === 0) {

    wardrobeGrid.innerHTML = `
      <div class="empty-wardrobe">
        <div>✦</div>
        <p>Your wardrobe is waiting.</p>
        <span>Upload your first clothing item.</span>
      </div>
    `;

    return;
  }


  wardrobeGrid.innerHTML = "";


  wardrobe.forEach(item => {

    const card = document.createElement("div");

    card.className = "clothing-card";

    card.innerHTML = `
      <button
        class="remove-item"
        data-id="${item.id}"
      >
        ×
      </button>

      <img
        src="${item.image}"
        class="clothing-image"
        alt="${item.name}"
      >

      <div class="clothing-info">

        <div class="clothing-name">
          ${item.name}
        </div>

        <div class="clothing-category">
          ${item.category}
        </div>

      </div>
    `;


    wardrobeGrid.appendChild(card);

  });


  document.querySelectorAll(".remove-item")
    .forEach(button => {

      button.addEventListener("click", function () {

        const id =
          Number(this.dataset.id);

        const index =
          wardrobe.findIndex(
            item => item.id === id
          );

        if (index !== -1) {
          wardrobe.splice(index, 1);
        }

        renderWardrobe();

      });

    });

}


/* -------------------------
   MODE SELECTION
-------------------------- */

document
  .querySelectorAll(".mode")
  .forEach(button => {

    button.addEventListener("click", function () {

      document
        .querySelectorAll(".mode")
        .forEach(btn =>
          btn.classList.remove("active")
        );

      this.classList.add("active");

      currentMode =
        this.dataset.mode;

    });

  });


/* -------------------------
   GENERATE OUTFIT
-------------------------- */

generateButton.addEventListener(
  "click",
  generateOutfit
);

tryAgainButton.addEventListener(
  "click",
  generateOutfit
);


function generateOutfit() {

  if (wardrobe.length === 0) {

    alert(
      "Upload some clothes first!"
    );

    return;
  }


  const tops =
    wardrobe.filter(
      item => item.category === "top"
    );

  const bottoms =
    wardrobe.filter(
      item => item.category === "bottom"
    );

  const outerwear =
    wardrobe.filter(
      item => item.category === "outerwear"
    );

  const shoes =
    wardrobe.filter(
      item => item.category === "shoes"
    );

  const accessories =
    wardrobe.filter(
      item => item.category === "accessory"
    );


  const selectedTop =
    randomItem(tops);

  const selectedBottom =
    randomItem(bottoms);

  const selectedOuterwear =
    randomItem(outerwear);

  const selectedShoes =
    randomItem(shoes);

  const selectedAccessory =
    randomItem(accessories);


  const outfit = [
    selectedTop,
    selectedBottom,
    selectedOuterwear,
    selectedShoes,
    selectedAccessory
  ].filter(Boolean);


  if (outfit.length === 0) {

    alert(
      "Please upload at least one clothing item."
    );

    return;
  }


  updateAvatar(
    selectedTop,
    selectedBottom,
    selectedOuterwear,
    selectedShoes
  );


  updateOutfitList(outfit);


  const randomScore =
    Math.floor(
      Math.random() * 15
    ) + 85;

  scoreElement.textContent =
    `${randomScore}%`;


  updateText(outfit);


}


/* -------------------------
   RANDOM ITEM
-------------------------- */

function randomItem(array) {

  if (!array || array.length === 0) {
    return null;
  }

  const randomIndex =
    Math.floor(
      Math.random() * array.length
    );

  return array[randomIndex];

}


/* -------------------------
   UPDATE AVATAR
-------------------------- */

function updateAvatar(
  top,
  bottom,
  outerwear,
  shoes
) {

  if (top) {

    topLayer.style.backgroundImage =
      `url("${top.image}")`;

    topLayer.innerHTML = "";

  } else {

    topLayer.style.backgroundImage =
      "";

    topLayer.innerHTML =
      "<span>TOP</span>";

  }


  if (bottom) {

    bottomLayer.style.backgroundImage =
      `url("${bottom.image}")`;

    bottomLayer.innerHTML = "";

  } else {

    bottomLayer.style.backgroundImage =
      "";

    bottomLayer.innerHTML =
      "<span>BOTTOM</span>";

  }


  if (outerwear) {

    outerwearLayer.style.backgroundImage =
      `url("${outerwear.image}")`;

  } else {

    outerwearLayer.style.backgroundImage =
      "";

  }


  if (shoes) {

    shoesLayer.style.backgroundImage =
      `url("${shoes.image}")`;

    shoesLayer.innerHTML = "";

  } else {

    shoesLayer.style.backgroundImage =
      "";

    shoesLayer.innerHTML = `
      <div class="shoe-placeholder">
        SHOES
      </div>
    `;

  }

}


/* -------------------------
   UPDATE OUTFIT LIST
-------------------------- */

function updateOutfitList(outfit) {

  outfitList.innerHTML = "";


  outfit.forEach(item => {

    const element =
      document.createElement("div");

    element.className =
      "outfit-item";


    element.innerHTML = `

      <img
        src="${item.image}"
        alt="${item.name}"
      >

      <div>

        <strong>
          ${item.name}
        </strong>

        <small>
          ${item.category}
        </small>

      </div>

    `;


    outfitList.appendChild(element);

  });

}


/* -------------------------
   TEXT
-------------------------- */

function updateText(outfit) {

  const modeText = {

    school: {
      title: "Ready for the day.",
      description:
        "A comfortable and stylish outfit designed to keep you looking confident throughout the day.",
      tips: [
        "Keep the outfit simple and let one piece become the statement.",
        "Comfort and confidence make the strongest combination.",
        "Try keeping your colors balanced for a clean everyday look."
      ]
    },


    event: {
      title: "Make an entrance.",
      description:
        "A bold combination selected to help your outfit stand out for a special occasion.",
      tips: [
        "Choose one statement piece and keep the rest balanced.",
        "Confidence is the best accessory for any event.",
        "Mixing different textures can make your outfit look more interesting."
      ]
    },


    comfort: {
      title: "Comfort, perfected.",
      description:
        "An easy and relaxed combination made from the clothes you already love.",
      tips: [
        "The best outfit is often the one you forget you are wearing.",
        "Soft layers can make an outfit feel effortless.",
        "Comfortable does not have to mean boring."
      ]
    },


    surprise: {
      title: "Something unexpected.",
      description:
        "A combination you might never have thought of creating yourself.",
      tips: [
        "Your wardrobe has more possibilities than you think.",
        "Sometimes the perfect combination is the unexpected one.",
        "Experimenting is how personal style becomes unique."
      ]
    }

  };


  const current =
    modeText[currentMode];


  outfitTitle.textContent =
    current.title;

  outfitDescription.textContent =
    current.description;


  styleTip.textContent =
    randomItem(current.tips);

}


/* -------------------------
   START
-------------------------- */

renderWardrobe();
