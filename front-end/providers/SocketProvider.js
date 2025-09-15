import useRegisterGameXocDia1PSocket from "@/hooks/useRegisterGameXocDia1PSocket";
import { useSession } from "next-auth/react";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { useDispatch } from "react-redux";
import { toast } from "react-toastify";
import { io } from "socket.io-client";
import SocketContext from "../context/socket";
import useRegisterGameKeno1PSocket from "../hooks/useRegisterGameKeno1PSocket";
import useRegisterGameKeno3PSocket from "../hooks/useRegisterGameKeno3PSocket";
import useRegisterGameKeno5PSocket from "../hooks/useRegisterGameKeno5PSocket";

import { setBalance } from "../redux/actions/balance";
import useRegisterUserBalanceSocket from "../hooks/useRegisterUserBalanceSocket";


const SocketProvider = (props) => {
  const { data: session, status } = useSession();
  const dispatch = useDispatch();
  const router = useRouter();
  const isAdminPage = router.pathname?.startsWith("/admin");
  const [value, setValue] = useState({
    isConnected: false,
    socket: null,
  });



  useEffect(() => {
    if (status === "authenticated") {
      dispatch(setBalance(session.user.money));
      socketInitializer();
      return () => {
        if (value.socket) {
          value.socket.disconnect();
        }
      };
    }
  }, [status]);

  useRegisterUserBalanceSocket({ value });
  useRegisterGameKeno1PSocket({ value });
  useRegisterGameKeno3PSocket({ value });
  useRegisterGameKeno5PSocket({ value });

  useRegisterGameXocDia1PSocket({
    value,
  });



  const socketInitializer = () => {
    // Connect to the same origin; Nginx will proxy /socket.io to backend
    const socket = io({
      auth: {
        token: `Bearer ${session.user.accessToken}`,
      },
    });

    socket.on("connect", () => {
      console.log("recovered?", socket.recovered);

      setValue((state) => ({
        ...state,
        isConnected: socket.connected,
        socket: socket,
      }));
    });
    socket.on("disconnect", () => {
      console.log("socket disconect", socket);
      setValue((state) => ({
        ...state,
        isConnected: socket.connected,
        socket: socket,
      }));
    });
    socket.on("connect_error", (err) => {
      setValue((state) => ({
        ...state,
        isConnected: socket.connected,
        socket: socket,
      }));
      console.log("error", err);
      router.push("/sign-out");
      toast.error("Lỗi kết nối vui lòng thực hiện lại sau ít phút. ", {
        toastId: "error_connect_socket",
      });
    });


  };



  return (
    <SocketContext.Provider value={value}>
      {props.children}

    </SocketContext.Provider>
  );
};
export default SocketProvider;
