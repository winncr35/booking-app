import axios from 'axios';

const createUser = async () => {
    try {
        const res = await axios.post('http://localhost:8080/api/...', {
            name: 'Test User',
            email: 'test@mail.com',
            address: '123 Street'
        });
        console.log('Created:', res.data);
    } catch (err) {
        console.error('Error creating user:', err);
    }
};

export { createUser };