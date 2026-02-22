// reviews.js – Sorting and Pagination for Customer Reviews

const reviews = [
  {
    stars: 1,
    date: "08/21/2025",
    dateVal: 20250821,
    name: "Candice",
    badge: "shop",
    title: "",
    body: "Flavours were too overpowering for me. I much prefew the white and golden honey!",
  },
  {
    stars: 5,
    date: "02/10/2025",
    dateVal: 20250210,
    name: "Sonia",
    badge: "dark",
    title: "The perfect gift for the cinnamon lover in your life",
    body: "Perfectly balanced",
  },
  {
    stars: 5,
    date: "09/09/2024",
    dateVal: 20240909,
    name: "Barbara Cleveland",
    badge: "dark",
    title: "Fantastic!",
    body: "I was given a sample size of Drizzle-tumeric and found it a great ingredient to cook with, or to just spread on toast. I went ahead and ordered both the ginger and cinnamon and they both are very, very good.",
  },
  {
    stars: 5,
    date: "07/06/2024",
    dateVal: 20240706,
    name: "Gail",
    badge: "shop",
    title: "",
    body: "Wonderful product! I love it!!",
  },
  {
    stars: 5,
    date: "04/08/2024",
    dateVal: 20240408,
    name: "Cynthia Currie",
    badge: "dark",
    title: "Outstandingly Delectable",
    body: "This is not my 1st order and I will continue to be a customer because you most assuredly get what you pay for. It has no comparison.",
  },
];

const PER_PAGE = 5;
let currentPage = 1;
let currentSort = "recent";

function starHTML(count) {
  let html = '<span class="gold">';
  for (let i = 0; i < count; i++) html += "&#9733;";
  html += "</span>";
  if (count < 5) {
    html += '<span class="empty">';
    for (let i = count; i < 5; i++) html += "&#9733;";
    html += "</span>";
  }
  return html;
}

function avatarHTML(badge) {
  return `
    <div class="reviewer-avatar">
      <svg viewBox="0 0 32 32" fill="none">
        <circle cx="16" cy="12" r="6" stroke="#555" stroke-width="1.5"/>
        <path d="M4 28 Q4 20 16 20 Q28 20 28 28" stroke="#555" stroke-width="1.5" fill="none"/>
      </svg>
      <span class="verified-shop">&#10003;</span>
    </div>`;
}

function badgeHTML(badge, name) {
  if (badge === "shop") {
    return `<span class="reviewer-name">${name}</span><span class="reviewer-badge shop">Verified by shop</span>`;
  }
  return `<span class="reviewer-name">${name}</span><span class="reviewer-badge dark">Verified</span>`;
}

function renderReviews() {
  let sorted = [...reviews];

  if (currentSort === "recent") {
    sorted.sort((a, b) => b.dateVal - a.dateVal);
  } else if (currentSort === "highest") {
    sorted.sort((a, b) => b.stars - a.stars || b.dateVal - a.dateVal);
  } else if (currentSort === "lowest") {
    sorted.sort((a, b) => a.stars - b.stars || b.dateVal - a.dateVal);
  }

  const start = (currentPage - 1) * PER_PAGE;
  const paginated = sorted.slice(start, start + PER_PAGE);

  const list = document.getElementById("reviewsList");
  list.innerHTML = paginated
    .map(
      (r) => `
    <div class="review-item">
      <div class="review-top">
        <div class="review-stars">${starHTML(r.stars)}</div>
        <span class="review-date">${r.date}</span>
      </div>
      <div class="reviewer">
        ${avatarHTML(r.badge)}
        ${badgeHTML(r.badge, r.name)}
      </div>
      ${r.title ? `<p class="review-title">${r.title}</p>` : ""}
      <p class="review-body">${r.body}</p>
    </div>
  `,
    )
    .join("");

  renderPagination(sorted.length);
}

function renderPagination(total) {
  const totalPages = Math.ceil(total / PER_PAGE);
  const pagination = document.querySelector(".reviews-pagination");
  pagination.innerHTML = "";

  for (let i = 1; i <= totalPages; i++) {
    const btn = document.createElement("button");
    btn.className = "page-btn" + (i === currentPage ? " active" : "");
    btn.textContent = i;
    btn.addEventListener("click", () => {
      currentPage = i;
      renderReviews();
    });
    pagination.appendChild(btn);
  }

  // Next / Last
  if (totalPages > 1) {
    const next = document.createElement("button");
    next.className = "page-btn";
    next.innerHTML = "&#8250;";
    next.addEventListener("click", () => {
      if (currentPage < totalPages) {
        currentPage++;
        renderReviews();
      }
    });
    pagination.appendChild(next);

    const last = document.createElement("button");
    last.className = "page-btn";
    last.innerHTML = "&#187;";
    last.addEventListener("click", () => {
      currentPage = totalPages;
      renderReviews();
    });
    pagination.appendChild(last);
  }
}

// Sort select
document.getElementById("sortSelect").addEventListener("change", function () {
  const val = this.value;
  if (val === "Most Recent") currentSort = "recent";
  else if (val === "Highest Rated") currentSort = "highest";
  else if (val === "Lowest Rated") currentSort = "lowest";
  currentPage = 1;
  renderReviews();
});

// Write review button
document.querySelectorAll(".write-btn").forEach((btn) => {
  btn.addEventListener("click", () => {
    alert("Review form coming soon!");
  });
});

// Init
renderReviews();
