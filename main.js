// Do your work here...
const STORAGE_KEY = "bookshelfApp";
const SEARCH_KEY = "searchKeyword";

const generateBookId = () => +new Date();

const getBooks = () => JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
const saveBooks = (books) => localStorage.setItem(STORAGE_KEY, JSON.stringify(books));

const getSearchKeyword = () => localStorage.getItem(SEARCH_KEY) || "";
const saveSearchKeyword = (keyword) => localStorage.setItem(SEARCH_KEY, keyword);

const showToast = (message, type = "success") => {
  const toastContainer = document.getElementById("toast-container");
  const toast = document.createElement("div");
  toast.className = `toast ${type}`;
  toast.textContent = message;

  toastContainer.appendChild(toast);

  setTimeout(() => {
    toast.remove();
  }, 3500);
};

const createBook = (title, author, year, isComplete) => {
  const books = getBooks();
  const newBook = {
    id: generateBookId(),
    title,
    author,
    year: Number(year),
    isComplete,
  };
  books.push(newBook);
  saveBooks(books);
  showToast("Buku berhasil ditambahkan ✅", "success");
};

const updateBook = (id, updatedData) => {
  let books = getBooks();
  books = books.map((b) => (b.id === id ? { ...b, ...updatedData } : b));
  saveBooks(books);
  showToast("Buku berhasil diperbarui ✏️", "info");
};

const deleteBook = (id) => {
  let books = getBooks();
  books = books.filter((b) => b.id !== id);
  saveBooks(books);
  showToast("Buku berhasil dihapus 🗑️", "error");
};

const renderBooks = () => {
  const books = getBooks();
  const keyword = getSearchKeyword().toLowerCase();

  const incompleteShelf = document.getElementById("incompleteBookList");
  const completeShelf = document.getElementById("completeBookList");
  const searchShelf = document.getElementById("searchBookList");

  incompleteShelf.innerHTML = "";
  completeShelf.innerHTML = "";
  searchShelf.innerHTML = "";

  const filteredBooks = keyword
    ? books.filter((b) => b.title.toLowerCase().includes(keyword))
    : [];

  const createBookNode = (book) => {
    const container = document.createElement("div");
    container.dataset.bookid = book.id;
    container.dataset.testid = "bookItem";
    container.className = "book-card animate-in"; 

    const titleEl = document.createElement("h3");
    titleEl.dataset.testid = "bookItemTitle";
    titleEl.textContent = book.title;

    const authorEl = document.createElement("p");
    authorEl.dataset.testid = "bookItemAuthor";
    authorEl.textContent = `Penulis: ${book.author}`;

    const yearEl = document.createElement("p");
    yearEl.dataset.testid = "bookItemYear";
    yearEl.textContent = `Tahun: ${book.year}`;

    const buttonGroup = document.createElement("div");
    buttonGroup.className = "button-container";

    const toggleBtn = document.createElement("button");
    toggleBtn.dataset.testid = "bookItemIsCompleteButton";
    toggleBtn.textContent = book.isComplete ? "Belum selesai dibaca" : "Selesai dibaca";
    toggleBtn.className = "button-primary";
    toggleBtn.onclick = () => {
      updateBook(book.id, { isComplete: !book.isComplete });
      renderBooks();
    };

    const deleteBtn = document.createElement("button");
    deleteBtn.dataset.testid = "bookItemDeleteButton";
    deleteBtn.textContent = "Hapus buku";
    deleteBtn.className = "button-delete";
    deleteBtn.onclick = () => {
      deleteBook(book.id);
      renderBooks();
    };

    const editBtn = document.createElement("button");
    editBtn.dataset.testid = "bookItemEditButton";
    editBtn.textContent = "Edit buku";
    editBtn.className = "button-edit";
    editBtn.onclick = () => {
      localStorage.setItem("activeBook", book.id);
      document.querySelector(".edit-section").classList.remove("hidden");
      fillEditForm();
    };

    buttonGroup.append(toggleBtn, deleteBtn, editBtn);
    container.append(titleEl, authorEl, yearEl, buttonGroup);

    return container;
  };

  if (keyword) {
    if (filteredBooks.length) {
      filteredBooks.forEach((book) => searchShelf.appendChild(createBookNode(book)));
    } else {
      searchShelf.innerHTML = "<div class='nobook'>Tidak ada buku ditemukan</div>";
    }
  }

  const uncompleted = books.filter((b) => !b.isComplete);
  const completed = books.filter((b) => b.isComplete);

  if (uncompleted.length) {
    uncompleted.forEach((book) => incompleteShelf.appendChild(createBookNode(book)));
  } else {
    incompleteShelf.innerHTML = "<div class='nobook'>Tidak ada buku yang ditampilkan</div>";
  }

  if (completed.length) {
    completed.forEach((book) => completeShelf.appendChild(createBookNode(book)));
  } else {
    completeShelf.innerHTML = "<div class='nobook'>Tidak ada buku yang ditampilkan</div>";
  }
};

const addForm = document.getElementById("bookForm");
addForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const title = document.getElementById("bookFormTitle").value;
  const author = document.getElementById("bookFormAuthor").value;
  const year = document.getElementById("bookFormYear").value;
  const isComplete = document.getElementById("bookFormIsComplete").checked;

  createBook(title, author, year, isComplete);
  addForm.reset();
  renderBooks();
});

const fillEditForm = () => {
  const activeBookId = Number(localStorage.getItem("activeBook"));
  const book = getBooks().find((b) => b.id === activeBookId);
  if (!book) return;

  document.getElementById("bookEditFormTitle").value = book.title;
  document.getElementById("bookEditFormAuthor").value = book.author;
  document.getElementById("bookEditFormYear").value = book.year;
  document.getElementById("bookEditFormIsComplete").checked = book.isComplete;
};

const editForm = document.getElementById("bookEditForm");
editForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const activeBookId = Number(localStorage.getItem("activeBook"));

  updateBook(activeBookId, {
    title: document.getElementById("bookEditFormTitle").value,
    author: document.getElementById("bookEditFormAuthor").value,
    year: Number(document.getElementById("bookEditFormYear").value),
    isComplete: document.getElementById("bookEditFormIsComplete").checked,
  });

  document.querySelector(".edit-section").classList.add("hidden");
  renderBooks();
});

document.getElementById("cancelEditButton").addEventListener("click", () => {
  document.querySelector(".edit-section").classList.add("hidden");
});

const searchForm = document.getElementById("searchBook");
searchForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const keyword = document.getElementById("searchBookTitle").value.trim();
  saveSearchKeyword(keyword);
  renderBooks();
});

const toggleBtn = document.querySelector(".dark-toggle");
toggleBtn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode"); 
});

localStorage.setItem(SEARCH_KEY, "");
renderBooks();
