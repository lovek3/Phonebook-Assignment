import { sortByPhoneNumberAsc, sortByDateAddedAsc } from './utils/sorting.js';
import {searchByNameOrPhoneNumber} from './utils/searching.js';

export class PhoneBook {
  constructor() {
    this.contacts = [];
  }

  // Add a new contact
  addContact(name, phoneNumber, email = '', dateAdded = new Date()) {
    const contact = {
      name,
      phoneNumber,
      email,
      dateAdded,
    };
    this.contacts.push(contact);
  }

  // Update an existing contact by phone number
  updateContact(phoneNumber, newDetails) {
    const contact = this.contacts.find(contact => contact.phoneNumber === phoneNumber);
    if (contact) {
      contact.name = newDetails.name || contact.name;
      contact.phoneNumber = newDetails.phoneNumber || contact.phoneNumber;
      contact.email = newDetails.email || contact.email;
      contact.dateAdded = newDetails.dateAdded || contact.dateAdded;
    } else {
      console.log('Contact not found');
    }
  }

  // Delete a contact by phone number
  deleteContact(phoneNumber) {
    this.contacts = this.contacts.filter(contact => contact.phoneNumber !== phoneNumber);
  }

  // View all contacts
  viewContacts() {
    return this.contacts;
  }

  // Sort contacts by Phone Number (Ascending)
  sortContactsByPhone() {
    sortByPhoneNumberAsc(this.contacts);
  }

  // Sort contacts by Date Added (Ascending)
  sortContactsByDate() {
    sortByDateAddedAsc(this.contacts);
  }

  // Search contacts by Name or Phone Number
  search(query) {
    return searchByNameOrPhoneNumber(this.contacts, query);
  }
};
