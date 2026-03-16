function validateName(name) {
    if (!name) {
        throw new Error('O nome é obrigatório');
    }
    if (typeof name !== 'string') {
        throw new Error('O nome deve ser um texto');
    }
    if (name.trim().length < 2) {
        throw new Error('O nome deve conter pelo menos 3 caracteres');
    }
}

function validatePhoneNumber(phoneNumber) {
    if (!phoneNumber) {
        throw new Error('O número de telefone é obrigatório');
    }
    if (typeof phoneNumber !== 'string') {
        throw new Error('O número de telefone deve ser um número');
    }
    if (phoneNumber.length < 8) {
        throw new Error('O número de telefone deve conter pelo menos 9 dígitos');
    }
}

function validateEmail(email) {
    if (!email) {
        throw new Error('O email é obrigatório');
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        throw new Error('O email deve ser um endereço de email válido');
    }
}

function validateFavorite(favorite) {
  if (favorite === undefined) {
    return false; // padrão
  }

   if (typeof favorite !== 'boolean') {
    throw new Error('Favorite deve ser true ou false');
  }

}

module.exports = {
    validateName,
    validatePhoneNumber,
    validateEmail,
    validateFavorite
};

