import React, { useState, useCallback, use, useEffect } from 'react';

let logoutTimer;
export const useAuth = () => {
    const [token, setToken] = useState(null);
    const [userId, setUserId] = useState(null);
    const [tokenExpirationDate1, setTokenExpirationDate] = useState();

    const login = useCallback((uid, token, expirationDate) => {
        setToken(token);
        setUserId(uid)


        const tokenExpirationDate = expirationDate ? new Date(expirationDate) : new Date(new Date().getTime() + 1000 * 60 * 60);

        setTokenExpirationDate(tokenExpirationDate) // this will set the expiration date in the state
        localStorage.setItem('userData', JSON.stringify({ userId: uid, token: token, expiration: tokenExpirationDate.toISOString() }));
    }, []);

    const logout = useCallback(() => {
        setToken(null);
        setTokenExpirationDate(null); // clears the existing expiration date
        setUserId(null)

        localStorage.removeItem('userData');
    }, []);

    // this useEffect handles the auto logout when the token expires
    useEffect(() => {

        const remainingTime = tokenExpirationDate1 - new Date().getTime();

        if (token && tokenExpirationDate1) {

            logoutTimer = setTimeout(logout, remainingTime)
        }
        else {
            clearTimeout(logoutTimer)
        }

    }, [token, logout, tokenExpirationDate1])

    // this useEffect runs when the app loads and checks if there is a stored token
    useEffect(() => {

        const storedData = JSON.parse(localStorage.getItem('userData'));
        if (storedData && storedData.token && new Date(storedData.expiration) > new Date()) {
            login(storedData.userId, storedData.token, new Date(storedData.expiration))

        }

    }, [login])

    return { token, login, logout, userId }
}