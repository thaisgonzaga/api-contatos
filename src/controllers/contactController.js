const contactService = require('../services/contactService');

function createContact(req, res) {
    try {
        const data = req.body;
        const newContact = contactService.createContact(data);
        res.status(201).json(newContact);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
}

function listContacts(req, res) {
    try {
        const contacts = contactService.listContacts();
        res.status(200).json(contacts);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
}

function getContactById(req, res) {
    try {
        const contact = contactService.getContactById(req.params.id);
        res.status(200).json(contact);
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
}

function deleteContact(req, res) {
    try {
        const {id} = req.params;
        contactService.deleteContact(id);
        res.status(200).json({ message: 'Contato excluído com sucesso.' });
    } catch (error) {
        res.status(404).json({ error: error.message });
    }
}

function updateContact(req, res) {
    try {
        const { id } = req.params;
        const data = req.body;
        const updatedContact = contactService.updateContact(id, data);
        res.status(200).json(updatedContact);
    } catch (error) {
        if (error.message === 'Contato não encontrado.') {
            res.status(404).json({ error: error.message });
        } else {
            res.status(400).json({ error: error.message });
        }
    }
}

module.exports = {
    createContact,
    listContacts,
    getContactById,
    deleteContact,
    updateContact
};