import axios from 'axios'

const api = axios.create({
    baseURL: 'http://10.121.138.148'
})

export default api