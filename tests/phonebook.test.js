import { expect } from 'chai';
import { PhoneBook } from '../src/phoneBook.js';

describe('PhoneBook Class', () => {
  let phoneBook;

  beforeEach(() => {
    phoneBook = new PhoneBook();
  });

  describe('addContact', () => {
    it('should add a contact correctly', () => {
      phoneBook.addContact('John Doe', '1234567890', 'john@example.com', new Date());
      const contacts = phoneBook.viewContacts();
      expect(contacts).to.have.lengthOf(1);
      expect(contacts[0]).to.include({
        name: 'John Doe',
        phoneNumber: '1234567890',
        email: 'john@example.com'
      });
    });

    it('should add a contact with default email and date', () => {
      phoneBook.addContact('Jane Doe', '9876543210');
      const contacts = phoneBook.viewContacts();
      expect(contacts[0]).to.include({
        name: 'Jane Doe',
        phoneNumber: '9876543210',
        email: ''
      });
      expect(contacts[0].dateAdded).to.be.a('date');
    });
  });

  describe('updateContact', () => {
    it('should update a contact correctly', () => {
      phoneBook.addContact('John Doe', '1234567890', 'john@example.com');
      phoneBook.updateContact('1234567890', { name: 'John Smith', email: 'johnsmith@example.com' });
      const contacts = phoneBook.viewContacts();
      expect(contacts[0].name).to.equal('John Smith');
      expect(contacts[0].email).to.equal('johnsmith@example.com');
    });

    it('should not update a contact if it does not exist', () => {
      const initialContactsLength = phoneBook.viewContacts().length;
      phoneBook.updateContact('9999999999', { name: 'Nonexistent Contact' });
      const contacts = phoneBook.viewContacts();
      expect(contacts).to.have.lengthOf(initialContactsLength);
    });
  });

  describe('deleteContact', () => {
    it('should delete a contact correctly', () => {
      phoneBook.addContact('John Doe', '1234567890');
      phoneBook.deleteContact('1234567890');
      const contacts = phoneBook.viewContacts();
      expect(contacts).to.have.lengthOf(0);
    });

    it('should not delete anything if contact does not exist', () => {
      phoneBook.addContact('John Doe', '1234567890');
      const initialContactsLength = phoneBook.viewContacts().length;
      phoneBook.deleteContact('9999999999');
      const contacts = phoneBook.viewContacts();
      expect(contacts).to.have.lengthOf(initialContactsLength); // Contact should still exist
    });
  });

  describe('sortContactsByPhone', () => {
    it('should sort contacts by phone number in ascending order', () => {
      phoneBook.addContact('John Doe', '9876543210');
      phoneBook.addContact('Jane Doe', '1234567890');
      phoneBook.sortContactsByPhone();
      const contacts = phoneBook.viewContacts();
      expect(contacts[0].phoneNumber).to.equal('1234567890');
      expect(contacts[1].phoneNumber).to.equal('9876543210');
    });
  });

  describe('sortContactsByDate', () => {
    it('should sort contacts by date added in ascending order', () => {
      const date1 = new Date(2023, 1, 1);
      const date2 = new Date(2024, 1, 1);
      phoneBook.addContact('John Doe', '1234567890', '', date2);
      phoneBook.addContact('Jane Doe', '9876543210', '', date1);
      phoneBook.sortContactsByDate();
      const contacts = phoneBook.viewContacts();
      expect(contacts[0].dateAdded).to.equal(date1);
      expect(contacts[1].dateAdded).to.equal(date2);
    });
  });

  describe('search', () => {
    it('should return contacts matching name or phone number', () => {
      phoneBook.addContact('John Doe', '1234567890');
      phoneBook.addContact('Jane Doe', '9876543210');
      const result = phoneBook.search('John');
      expect(result).to.have.lengthOf(1);
      expect(result[0].name).to.equal('John Doe');
      
      const resultPhone = phoneBook.search('9876543210');
      expect(resultPhone).to.have.lengthOf(1);
      expect(resultPhone[0].phoneNumber).to.equal('9876543210');
    });

    it('should return an empty array if no matches found', () => {
      const result = phoneBook.search('Nonexistent');
      expect(result).to.have.lengthOf(0);
    });
  });
});