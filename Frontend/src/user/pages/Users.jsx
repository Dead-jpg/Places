import React, { useEffect, useState } from 'react';

import UsersList from '../components/UsersList';
import ErrorModal from '../../shared/components/UIElements/ErrorModal';
import LoadingSpinner from '../../shared/components/UIElements/LoadingSpinner';
import { useHttpClient } from '../../shared/hooks/http-hook';
const Users = () => {
  const { isLoading, error, sendRequest, clearError } = useHttpClient()
  const [loadedUsers, setLoadedUsers] = useState();


  useEffect(() => {
    const fetchUsers = async () => {

      try {

        const responseData = await sendRequest(import.meta.env.VITE_BACKEND_URL + "/users");
        setLoadedUsers(responseData.users);
      } catch (err) {

      }
    }
    fetchUsers()
  }, [sendRequest])

  const ErrorHandler = () => {
    clearError();
  }

  return (
    <>
      <ErrorModal onClear={ErrorHandler} error={error} />
      {isLoading && <LoadingSpinner asOverlay={true} />}
      {!isLoading && loadedUsers && <UsersList items={loadedUsers} />}
    </>
  )
};

export default Users;
