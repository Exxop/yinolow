import { useCallback, useState } from "react"
import { RequestContext } from "./RequestContext"


export const RequestProvider = ({ children }) => {
    const [isRequestOpen, setIsRequestOpen] = useState(false);

    const openRequest = useCallback(() => {
        console.log('opennig request modal');
        setIsRequestOpen(true);
    }, []);

    const closeRequest = useCallback(() => {
        console.log('closing request modal');
        setIsRequestOpen(false);
    }, []);


    return (
        <RequestContext.Provider value={{isRequestOpen, openRequest, closeRequest}}>
            {children}
        </RequestContext.Provider>
    )
};