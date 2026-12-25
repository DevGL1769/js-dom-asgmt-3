// STEP 1: DOM References
// Grab the three elements from the HTML using their IDs:
// - searchInput (the text input)
// - searchResults (the container where result cards will go)
// - spinner (the loading indicator)

const searchInputEl = document.getElementById("searchInput");
const searchResultsEl = document.getElementById("searchResults");
const spinnerEl = document.getElementById("spinner");

// STEP 2: Build One Result Card
// Function name: createAndAppendSearchResult(result)
// Hint: Use object destructuring to pull { title, link, description } from result.
// Build the card piece by piece using document.createElement(...) and classList.add(...):
// - Wrapper <div> with class "result-item"
// - Title <a>: href = link, target = "_blank", rel = "noopener noreferrer", textContent = title, class "result-title"
// - Line break <br>
// - URL <a>: same href/target/rel, textContent = link, class "result-url"
// - Line break <br>
// - Description <p>: textContent = description, class "link-description"
// Append each child onto resultItemEl, then append resultItemEl onto searchResultsEl.

function createAndAppendSearchResult(result) {

  const {title, link, description} = result;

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

  const UrlEl = document.createElement("a");
  UrlEl.href = link;
  UrlEl.target = "_blank";
  UrlEl.rel = "noopener norefferer";
  UrlEl.textContent = link;
  UrlEl.classList.add("result-url");
  resultItemEl.appendChild(UrlEl);

  const lineBreakEl = document.createElement("br");
  resultItemEl.appendChild(lineBreakEl);

  const descriptionEl = document.createElement("p");
  descriptionEl.textContent = description;
  descriptionEl.classList.add("link-description");
  resultItemEl.appendChild(descriptionEl);

  searchResultsEl.appendChild(resultItemEl);

}

// STEP 3: Handle the Results Array
// Function name: displayResults(searchResults)
// Hint: First hide the spinner by adding the "d-none" class.
// Check if searchResults is missing or empty (length === 0):
//   - If empty, create a <p> saying "No Results Found", append it to searchResultsEl, and return early.
// Otherwise, loop through searchResults (for...of) and call createAndAppendSearchResult(result).

function displayResults(searchResults) {

  spinnerEl.classList.add("d-none");
  if(!searchResults || searchResults.length === 0) {
    const emptyEl = document.createElement("p");
    emptyEl.textContent = "No Results Found";
    searchResultsEl.appendChild(emptyEl);
    return;
  }

  for(const result of searchResults){
    createAndAppendSearchResult(result);
  }

}

// STEP 4: Trigger Search & Fetch Data
// Function name: searchWikipedia(event)
// Hint: Guard clauses first:
//   - If event.key !== "Enter", return.
//   - Read searchInputEl.value.trim(); if empty string, return.
// Reset UI before the network call:
//   - Clear searchResultsEl (textContent = "")
//   - Show spinner (remove "d-none")
// Build URL:
//   - "https://apis.ccbp.in/wiki-search?search=" + encodeURIComponent(searchTerm)
// Fetch flow:
//   - fetch(url)
//   - First .then(response): check response.ok; if false, throw an Error, else return response.json()
//   - Second .then(data): pass data.search_results into displayResults(...)
//   - .catch(): hide spinner, create a <p> with a retry/error message, and append to searchResultsEl

function searchWikipedia(event) {

  if(event.key !== "Enter") return;

  const searchTerm = searchInputEl.value.trim();
  if(searchTerm === "") return;

  searchResultsEl.textContent = "";
  spinnerEl.classList.remove("d-none");

  const url = `https://apis.ccbp.in/wiki-search?search=${encodeURIComponent(searchTerm)}`;

  fetch(url)
  .then(
    (response) => {
      if(!response.ok){
        throw new Error(`HTTP ${response.status}`);
      }
      return response.json();
    }
  )
  .then(
    (data) => {
      displayResults(data.search_results);
    }
  )
  .catch(() => {
    spinnerEl.classList.add("d-none");
    const errorEl = document.createElement("p");
    errorEl.textContent = "Could not load results. Try again.";
    searchResultsEl.appendChild(errorEl);
  });
}
// STEP 5: Attach the Event Listener
// Listen for "keydown" on searchInputEl and pass searchWikipedia as the handler.

searchInputEl.addEventListener("keydown", searchWikipedia);