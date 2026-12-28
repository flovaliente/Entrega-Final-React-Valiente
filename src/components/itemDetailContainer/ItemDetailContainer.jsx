import React, { useEffect, useState } from 'react';
import { useParams } from "react-router-dom";
import { getDocs, collection, query, where, limit, getDoc, doc } from 'firebase/firestore';
import { db } from '../../firebase/client.js';
import { getProductImage } from '../../utils/productImage.js';
import ItemDetail from '../itemDetail/ItemDetail.jsx';
import "./itemDetailContainer.css"



const ItemDetailContainer = () => {
    const { id } = useParams();
    const [ product, setProduct ] = useState([]);
    
    
    //PARA TRAER SOLO UN PRODUCTO DE LA BASE DE DATOS
    const productRef = doc(db, 'products', id);

    const getProduct = () =>{
        getDoc(productRef).then((snapshot =>{
        if(snapshot.exists()){
            const data = snapshot.data();
            const productData = { id: snapshot.id, ...data, image: getProductImage(data.image) };
            console.log( productData);
            setProduct(productData);
        }
        }))
    }

    useEffect(() =>{
        getProduct();
    }, [])


    return(
        <ItemDetail product={product} />
    )
}
  
export default ItemDetailContainer;