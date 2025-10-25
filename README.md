# 📖 Phone Book Application – Sorting Problem Assignment

## 🧩 Overview
This project implements a simple **Phone Book application** using JavaScript to demonstrate understanding of **data structures, algorithms, and sorting techniques**.  
It allows users to add, update, delete, search, and sort phone book entries efficiently.

---

## ⚙️ Features
✅ **Add Contact** – Add a new contact with name, phone number, email, and timestamp.  
✅ **Update Contact** – Modify existing contact details using phone number.  
✅ **Delete Contact** – Remove a contact from the list.  
✅ **View Contacts** – Display all saved contacts.  
✅ **Search Contact** – Search by name or phone number (case-insensitive).  
✅ **Sorting Options:**
- Sort by **Name (A–Z)**
- Sort by **Phone Number (Ascending)**
- Sort by **Date Added (Oldest to Newest)**

---

## 🧠 Algorithms Used
- **Insertion Sort**: Used in `sorting.js` for sorting operations.  
  Chosen for its simplicity and stable behavior.  
- **Linear Search**: Used in `searching.js` to find contacts by name or phone number.

---

## 🧱 Project Structure
```
📂 phonebook-app
 ┣ 📜 index.js              → Main entry file (runs the app)
 ┣ 📜 phoneBook.js          → Class containing all phone book operations
 ┣ 📂 utils
 ┃ ┣ 📜 sorting.js          → Sorting functions (name, phone, date)
 ┃ ┗ 📜 searching.js        → Search function (by name or phone)
 ┣ 📜 package.json          → Node project configuration
```

---

## 🚀 How to Run
1. Make sure you have **Node.js** installed.  
2. Open the terminal and navigate to your project folder.  
3. Run the following command:
   ```bash
   node index.js
   ```
4. Check the console for outputs showing contacts being added, sorted, searched, and deleted.

---

## ✨ Example Output
```
All Contacts: [ { name: 'John Doe', phoneNumber: '1234567890', ... }, ... ]
Updated Contacts: [ ... ]
Contacts Sorted by Date (Ascending): [ ... ]
Contacts Sorted by Phone Number (Ascending): [ ... ]
Search Results for "Alice": [ { name: 'Alice Smith', ... } ]
Contacts After Deletion: [ ... ]
```

---

## 📚 Documentation
- `sorting.js`: Defines sorting algorithms (Insertion Sort) for name, phone number, and date.
- `searching.js`: Defines linear search functionality for name or phone number.
- `phoneBook.js`: Implements the `PhoneBook` class for all operations.
- `index.js`: Demonstrates the app features through examples.

---

## 🏁 Conclusion
This project demonstrates:
- Implementation of **custom sorting and searching algorithms**  
- Use of **modular JavaScript** structure  
- Understanding of **data structures** and **algorithmic efficiency**
