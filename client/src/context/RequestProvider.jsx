import { useCallback, useState } from "react"
import { RequestContext } from "./RequestContext"


export const RequestProvider = ({ children }) => {
    const [isRequestOpen, setIsRequestOpen] = useState(false);
    const [selectedProduct, setSelectedProduct] = useState(null);
    const [loading, setLoading] = useState(false);
    

    const openRequest = useCallback((product) => {
        console.log('opennig user request modal');
        console.log('RequestContext: request modal called with product:', product?.id, product?.name, product);
        if (!product || !product.id) {
        console.error('RequestContext: Invalid product passed to openSheet:', product);
        return;
        }
        console.log('RequestContext: Setting open request to true, loading to true');
        setLoading(true);
        setSelectedProduct({ ...product });
        setIsRequestOpen(true);

        const timer = setTimeout(() => {
            console.log('RequestContext: Loading complete for product:', product.id, product.name);
            setLoading(false);
        }, 300);
        return () => clearTimeout(timer);
    }, []);


    const closeRequest = useCallback(() => {
         console.log('RequestContext: Closing user request');
        setIsRequestOpen(false);
        setLoading(false);

        setTimeout(() => {
            console.log('ModalContext: Clearing selectedProduct');
            setSelectedProduct(null);
        }, 300);
    }, []);


    return (
        <RequestContext.Provider value={{isRequestOpen, selectedProduct, openRequest, closeRequest, loading}}>
            {children}
        </RequestContext.Provider>
    )
};