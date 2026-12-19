const searchInputEl = document.getElementById("searchInput");
const searchResultsEl = document.getElementById("searchResults");
const spinnerEl = document.getElementById("spinner");

function createAndAppendSearchResult(result) {
  const { title, link, description } = result;

  const resultItemEl = document.createElement("div");
  resultItemEl.classList.add("result-item");

  const titleEl = document.createElement("a");
  titleEl.href = link;
  titleEl.target = "_blank";
  titleEl.rel = "noopener noreferrer";
  titleEl.textContent = title;
  titleEl.classList.add("result-title");
  resultItemEl.appendChild(titleEl);

  const titleBreakEl = document.createElement("br");
  resultItemEl.appendChild(titleBreakEl);

  const urlEl = document.createElement("a");
  urlEl.href = link;
  urlEl.target = "_blank";
  urlEl.rel = "noopener noreferrer";
  urlEl.textContent = link;
  urlEl.classList.add("result-url");
  resultItemEl.appendChild(urlEl);

  const linkBreakEl = document.createElement("br");
  resultItemEl.appendChild(linkBreakEl);

  const descriptionEl = document.createElement("p");
  descriptionEl.textContent = description;
  descriptionEl.classList.add("link-description");
  resultItemEl.appendChild(descriptionEl);

  searchResultsEl.appendChild(resultItemEl);
}

function displayResults(searchResults) {
  spinnerEl.classList.add("d-none");

  if (!searchResults || searchResults.length === 0) {
    const emptyEl = document.createElement("p");
    emptyEl.textContent = "No Results Found";
    searchResultsEl.appendChild(emptyEl);
    return;
  }

  for (const result of searchResults) {
    createAndAppendSearchResult(result);
  }
}

function searchWikipedia(event) {
  if (event.key !== "Enter") {
    return;
  }

  const searchTerm = searchInputEl.value.trim();
  if (searchTerm === "") {
    return;
  }

  searchResultsEl.textContent = "";
  spinnerEl.classList.remove("d-none");

  const url = `https://apis.ccbp.in/wiki-search?search=${encodeURIComponent(searchTerm)}`;

  fetch(url)
    .then((response) => {
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    })
    .then((data) => {
      displayResults(data.search_results);
    })
    .catch(() => {
      spinnerEl.classList.add("d-none");
      const errorEl = document.createElement("p");
      errorEl.textContent = "Could not load results. Try again.";
      searchResultsEl.appendChild(errorEl);
    });
}

searchInputEl.addEventListener("keydown", searchWikipedia);