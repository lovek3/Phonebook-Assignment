export function sortByPhoneNumberAsc(contacts) {
  for (let i = 1; i < contacts.length; i++) {
    let current = contacts[i];
    let j = i - 1;
    while (j >= 0 && contacts[j].phoneNumber > current.phoneNumber) {
      contacts[j + 1] = contacts[j];
      j--;
    }
    contacts[j + 1] = current;
  }
}

export function sortByDateAddedAsc(contacts) {
  for (let i = 1; i < contacts.length; i++) {
    let current = contacts[i];
    let j = i - 1;
    while (j >= 0 && contacts[j].dateAdded > current.dateAdded) {
      contacts[j + 1] = contacts[j];
      j--;
    }
    contacts[j + 1] = current;
  }
};

