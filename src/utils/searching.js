// Linear search for contact by Name or Phone Number
export function searchByNameOrPhoneNumber(contacts, query) {
    return contacts.filter(contact =>
      contact.name.toLowerCase().includes(query.toLowerCase()) ||
      contact.phoneNumber.includes(query)
    );
  }