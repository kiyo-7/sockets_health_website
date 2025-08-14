import React, { createContext, useContext, useState, useEffect } from 'react';
import io from 'socket.io-client';
import { toast } from 'react-toastify';
import Cookies from 'js-cookie';

const SocketContext = createContext();

export const SocketProvider = ({ children }) => {
  const [socket, setSocket] = useState(null);
  const [info, setinfo] = useState([]);

useEffect(()=>{
  
  const fetchProfile = async () => {
    const token = Cookies.get("auth_token");

    try {
      const response = await fetch("http://localhost:8000/profile", {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();
      if (response.ok) {
        setinfo(prev => data.user);
        console.log(data.user)
      }
    } catch (err) {
      console.error(err);
    }
  };

  fetchProfile();
},[])


  useEffect( () => {


    const newSocket = io('http://localhost:8000', {
      withCredentials: true,
      transports: ['websocket'],
      reconnectionAttempts: 5, 
      reconnectionDelay: 1000,
    });

    setSocket(newSocket);

    // Notification handler
    newSocket.on('notification', (data) => {
      if (!info?.category || !info?.role) return;

      console.log('New notification:', data);
    
     info.category === data.category && info.role === "Doctor"&& toast.error(  <div>
        🚨 {data.message} <br />
        Patient ID: {data.patientId} <br />
        Patient: {data.patName} {data.patFamilyName} <br />
        Details: <br />
        HR: {data.details.heart_rate+" "} 
        T: {data.details.temperature+" "} 
        O₂: {data.details.o2_saturation}
      </div>
        , {
        position: "top-right",
        autoClose: 10000,
        closeOnClick: true,
        pauseOnHover: true,
         className: "w-[800px]"
      });
    });

    // Connection events
    newSocket.on('connect', () => {
      console.log('Connected to Socket.io server');
    });

    newSocket.on('disconnect', () => {
      console.log('Disconnected from Socket.io server');
    });

    newSocket.on('connect_error', (err) => {
      console.error('Connection error:', err.message);
      toast.warn('Reconnecting to server...');
    });

    // Cleanup on unmount
    return () => {
      newSocket.disconnect();
    };

  }, [info]);

  return (
    <SocketContext.Provider value={{ socket }}>
      {children}
    </SocketContext.Provider>
  );
};

export const useSocket = () => useContext(SocketContext);