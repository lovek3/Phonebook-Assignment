// src/index.js
import { PhoneBook } from './phoneBook.js';

// Initialize a new phone book
const phoneBook = new PhoneBook(); []

// Add some contacts
const timeStamp1 = new Date();
phoneBook.addContact('John Doe', '1234567890', 'john.doe@example.com', timeStamp1);
const timeStamp2 = new Date();
phoneBook.addContact('Alice Smith', '9876543210', 'alice.smith@example.com', timeStamp2);
const timeStamp3 = new Date();
phoneBook.addContact('Bob Johnson', '5551234567', 'bob.johnson@example.com', timeStamp3);

// View all contacts
console.log('All Contacts:', phoneBook.viewContacts());

// // Update a contact
phoneBook.updateContact('1234567890', { name: 'Johnathan Doe', email: 'johnathan.doe@example.com', dateAdded: new Date() });
console.log('Updated Contacts:', phoneBook.viewContacts());

// Sort contacts by Date (Ascending)
phoneBook.sortContactsByDate();
console.log('Contacts Sorted by Date (Ascending):', phoneBook.viewContacts());

// Sort contacts by Phone Number (Ascending)
phoneBook.sortContactsByPhone();
console.log('Contacts Sorted by Phone Number (Ascending):', phoneBook.viewContacts());

// Search for a contact by Name
const searchResult = phoneBook.search('Alice');
console.log('Search Results for "Alice":', searchResult);

// Delete a contact
phoneBook.deleteContact('5551234567');
console.log('Contacts After Deletion:', phoneBook.viewContacts());