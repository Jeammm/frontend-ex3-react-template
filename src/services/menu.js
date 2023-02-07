import axios from "axios"

export async function getAllMenues() {
    const pizza = await axios.get("http://localhost:3004/pizza/")
    const pasta = await axios.get("http://localhost:3004/pasta/")
    const dessert = await axios.get("http://localhost:3004/dessert/")
    const drinks = await axios.get("http://localhost:3004/drinks/")
    const sauces = await axios.get("http://localhost:3004/sauces/")
    const sides = await axios.get("http://localhost:3004/sides/")
    return [...pizza.data, ...pasta.data, ...dessert.data, ...drinks.data, ...sauces.data, ...sides.data]
}

export async function getMenues(category) {
    const res = await axios.get(`http://localhost:3004/${category}/`)
    return res.data
}

export async function getMenu(id) {
    const res = await getAllMenues()
    return res.filter(data => data.id === id)
}

export async function getPizza(id) {
    const pizza = await axios.get(`http://localhost:3004/pizza/${id}`)
    console.log(pizza.data)
    return [pizza.data]
}

export async function getPasta(id) {
    const pasta = await axios.get(`http://localhost:3004/pasta/${id}`)
    return [pasta.data]
}

export async function getDrinks(id) {
    const drinks = await axios.get(`http://localhost:3004/drinks/${id}`)
    return [drinks.data]
}

export async function getDessert(id) {
    const dessert = await axios.get(`http://localhost:3004/dessert/${id}`)
    return [dessert.data]
}

export async function getSauces(id) {
    const sauces = await axios.get(`http://localhost:3004/sauces/${id}`)
    return [sauces.data]
}

export async function getSides(id) {
    const sides = await axios.get(`http://localhost:3004/sides/${id}`)
    return [sides.data]
}

// export async function addPlace(place) {
//     const res = await axios.post(`http://localhost:9000/places`, place)
//     return res.data
// }