import axios from "axios";

const api = axios.create({
    baseURL: 'http://localhost:3000',
    withCredentials: true   // to send cookies with every request
})

export async function register({ username, email, password }) {

    try {
        const response = await api.post('/api/auth/register', {
            username, email, password
        })

        return response.data

    } catch (err) {

        console.log(err)

    }

}

export async function login({ email, password }) {

    try {

        const response = await api.post("/api/auth/login", {
            email, password
        })

        return response.data

    } catch (err) {
        console.log(err)
    }

}

export async function logout() {
    try {

        const response = await api.get("/api/auth/logout")

        return response.data

    } catch (err) {

    }
}

export async function getMe() {

    try {

        const response = await api.get("/api/auth/get-me")

        return response.data

    } catch (err) {
        console.log(err)
    }

}










// export async function register({username,email,password}) {
//     try {
//         const response = await axios.post('http://localhost:3000/api/auth/register',{ 
//             username, email, password 
//         },{
//             withCredentials: true   // to send cookies with the request
//         })
//         return response.data;
//     } catch (error) {
//         console.error("Error during registration:", error);
//     }
// }

// export async function login({email,password}){
//     try {
//         const response = await axios.post('http://localhost:3000/api/auth/login',{ 
//             email, password 
//         },{
//             withCredentials: true   // to send cookies with the request
//         })
//         return response.data;
//     } catch (error) {
//         console.error("Error during login:", error);
//     }   
// }

// export async function logout(){
//     try {
//         const response = await axios.get('http://localhost:3000/api/auth/logout',{},{
//             withCredentials: true   // to send cookies with the request
//         })
//         return response.data;
//     } catch (error) {
//         console.error("Error during logout:", error);
//     }
// }

// export async function getMe(){
//     try {
//         const response = await axios.get('http://localhost:3000/api/auth/get-me', {
//             withCredentials: true   // to send cookies with the request
//         })
//         return response.data;
//     } catch (error) {
//         console.error("Error fetching user info:", error);
//     }
// }