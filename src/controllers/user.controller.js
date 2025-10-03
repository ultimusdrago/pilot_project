// Example user controller
const getUser = (req, res) => {
    res.json({ id: req.params.id, name: 'Example User' });
};

const createUser = (req, res) => {
    const userData = req.body;
    // Handle user creation logic here
    res.json({ 
        message: 'User created successfully',
        user: userData
    });
};

module.exports = {
    getUser,
    createUser
};