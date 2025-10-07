const API = "https://database-1-1qin.onrender.com";

export const ProductApi = async () => {
    const res = await fetch(API + {});
    const data = await res.json();
    return data; 
}