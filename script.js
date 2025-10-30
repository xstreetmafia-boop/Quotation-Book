// Get references to the HTML elements
const quoteText = document.getElementById('quoteText');
const quoteAuthor = document.getElementById('quoteAuthor');
const addQuoteBtn = document.getElementById('addQuoteBtn');
const quoteList = document.getElementById('quoteList');

// --- 1. Load data when the page opens ---
document.addEventListener('DOMContentLoaded', loadQuotes);

// Function to save the current quote list to LocalStorage
function saveQuotes() {
    // Save the entire list's HTML structure
    localStorage.setItem('quoteData', quoteList.innerHTML);
}

// Function to load quotes from LocalStorage
function loadQuotes() {
    const savedData = localStorage.getItem('quoteData');
    if (savedData) {
        quoteList.innerHTML = savedData;
        // Re-attach event listeners to the loaded delete buttons
        attachDeleteListeners();
    }
}

// Function to re-attach delete listeners
function attachDeleteListeners() {
    // Find all delete buttons in the list
    const deleteButtons = quoteList.querySelectorAll('.delete-btn');
    deleteButtons.forEach(button => {
        button.addEventListener('click', deleteQuote);
    });
}

// Event handler to delete a quote
function deleteQuote(event) {
    event.stopPropagation(); 
    // Find the closest parent <li> (the quote item) and remove it
    const quoteItem = event.target.closest('li');
    if (quoteItem) {
        quoteList.removeChild(quoteItem);
        saveQuotes(); // Save changes after deletion
    }
}

// Function to create a new list item (quote)
function createNewQuote(text, author) {
    // 1. Create the new list item element (<li>)
    const listItem = document.createElement('li');
    
    // 2. Create the quote content elements
    const textSpan = document.createElement('span');
    textSpan.className = 'quote-text';
    textSpan.textContent = `"${text}"`;

    const authorSpan = document.createElement('span');
    authorSpan.className = 'quote-author';
    authorSpan.textContent = `- ${author || 'Unknown'}`; // Default to 'Unknown' if no author

    // 3. Create a delete button
    const deleteButton = document.createElement('button');
    deleteButton.textContent = 'X';
    deleteButton.className = 'delete-btn';

    // 4. Attach event listener to delete the quote
    deleteButton.addEventListener('click', deleteQuote);

    // 5. Append all elements to the list item
    listItem.appendChild(textSpan);
    listItem.appendChild(authorSpan);
    listItem.appendChild(deleteButton);

    // 6. Add the new list item to the main list
    quoteList.appendChild(listItem);
    
    // 7. Save after adding a new quote
    saveQuotes(); 
}

// Event Listener for the 'Add Quote' button click
addQuoteBtn.addEventListener('click', function() {
    const text = quoteText.value.trim();
    const author = quoteAuthor.value.trim();

    if (text !== "") { // Must have quote text
        createNewQuote(text, author);
        
        // Clear input fields
        quoteText.value = "";
        quoteAuthor.value = "";
        quoteText.focus();
    } else {
        alert("Please enter the quote text!");
    }
});

// Optional: Allow adding by pressing CTRL+Enter in the quote box
quoteText.addEventListener('keydown', function(event) {
    if (event.key === 'Enter' && event.ctrlKey) {
        addQuoteBtn.click();
    }
});