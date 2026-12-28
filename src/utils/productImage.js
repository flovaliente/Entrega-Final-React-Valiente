// Vite resuelve la URL final de cada foto incluida en src/assets.
const productImages = import.meta.glob('../assets/prod*.jpg', { eager: true, import: 'default' });

// En Firestore cada producto guarda la URL completa de su foto. De ahí se toma solo
// el nombre del archivo (por ejemplo, prod7.jpg) y se usa la foto del proyecto.
export const getProductImage = (imageUrl = '') => {
    const fileName = imageUrl.split('?')[0].split('/').pop();
    return productImages[`../assets/${fileName}`] ?? imageUrl;
};
