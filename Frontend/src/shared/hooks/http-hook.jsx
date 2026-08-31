import { use, useCallback, useEffect, useRef, useState } from "react";
export const useHttpClient = () => {
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState();
    const activeHttpsRequests = useRef([]);

    const sendRequest = useCallback(async (url, method = 'GET', body = null, headers = {}) => {

        setIsLoading(true);
        const httpAbortCtrl = new AbortController(); // this is used to cancel the previous http requests when a new request is made
        activeHttpsRequests.current.push(httpAbortCtrl); // storing the abort controller in the ref when a new request is made

        try {

            const response = await fetch(
                url,
                {
                    method,
                    body,
                    headers,
                    signal: httpAbortCtrl.signal
                });

            const responseData = await response.json();
            activeHttpsRequests.current = activeHttpsRequests.current.filter(reqCtrl => reqCtrl != httpAbortCtrl)
            if (!response.ok) {
                throw new Error(responseData.message);
            }
            setIsLoading(false)
            return responseData;

        } catch (err) {
            setError(err.message);
            setIsLoading(false);
            throw err;
        }

    }, []);


    const clearError = () => {
        setError(null);
    }
    useEffect(() => {

        return () => {
            activeHttpsRequests.current.forEach(abortCtr => abortCtr.abort());
        }

    }, [])
    return {
        isLoading, error, sendRequest, clearError
    }


}
