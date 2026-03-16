const contacts = require('../data/contacts');
const { createContact: createContactModel } = require('../models/contactModel');

const { validateName, validatePhoneNumber, validateEmail, validateFavorite } = require('../utils/validations/modelValidation');

const max_contacts = 10;

function formatContact(contact) {
    return {
        id: contact.id,
        name: contact.name,
        phoneNumber: contact.phoneNumber,
        email: contact.email,
        favorite: contact.favorite
    }
}

function createContact(data) {
    if (contacts.length >= max_contacts) {
        throw new Error('O número máximo de contatos foi atingido.');
    }

    const phoneExists = contacts.find(contact => contact.phoneNumber === data.phoneNumber);

    if (phoneExists) {
        throw new Error('O número de telefone já existe.');
    }

    const newContact = createContactModel(data);
    contacts.push(newContact);
    return formatContact(newContact);
}

function listContacts() {
    const orderedContacts = [...contacts].sort((a, b) => a.name.localeCompare(b.name));
    return orderedContacts.map(formatContact);
}

function getContactById(id) {
    const contact = contacts.find(contact => contact.id === id);
    if (!contact) {
        throw new Error('Contato não encontrado.');
    }
    return formatContact(contact);
}

function deleteContact(id) {
    const index = contacts.findIndex(contact => contact.id === id);
    if (index === -1) {
        throw new Error('Contato não encontrado.');
    }
    contacts.splice(index, 1);
}

function updateContact(id, data) {
    const contact = contacts.find(c => c.id === id);
    if (!contact) {
        throw new Error('Contato não encontrado.');
    }

    const phoneExists = contacts.find(c => c.id !== id && c.phoneNumber === data.phoneNumber);
    if (phoneExists) {
        throw new Error('O número de telefone já existe.');
    }

    validateName(data.name);
    validatePhoneNumber(data.phoneNumber);
    validateEmail(data.email);
    validateFavorite(data.favorite);

    contact.name = data.name.trim();
    contact.phoneNumber = data.phoneNumber;
    contact.email = data.email;
    contact.favorite = data.favorite;

    return formatContact(contact);
}

module.exports = {
    createContact,
    listContacts,
    getContactById,
    deleteContact,
    updateContact
};