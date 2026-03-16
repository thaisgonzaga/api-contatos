const express = require('express');

const router = express.Router();

const contactController = require('../controllers/contactController');

const validateContactMiddleware = require('../middleware/validateContactMiddleware');
const validateIdMiddleware = require('../middleware/validateIdMiddleware');

router.get(
    '/',
    contactController.listContacts
);

router.get(
    '/:id',
    validateIdMiddleware,
    contactController.getContactById
);

router.post(
    '/',
    validateContactMiddleware,
    contactController.createContact
);

router.put(
    '/:id',
    validateIdMiddleware,
    validateContactMiddleware,
    contactController.updateContact
);

router.delete(
    '/:id',
    validateIdMiddleware,
    contactController.deleteContact
);

module.exports = router;