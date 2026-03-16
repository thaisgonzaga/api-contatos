const { v4: uuidv4 } = require('uuid');

const { validateName, validatePhoneNumber, validateEmail, validateFavorite } = require('../utils/validations/modelValidation');

function createContact({name, phoneNumber, email, favorite}){

    const nameClean = name.trim();

    validateName(name);
    validatePhoneNumber(phoneNumber);
    validateEmail(email);
    validateFavorite(favorite); 

    return {
        id: uuidv4(),
        name: nameClean,
        phoneNumber,
        email,
        favorite,
        createDate: new Date().toISOString()
    };
}

module.exports = {
    createContact
};