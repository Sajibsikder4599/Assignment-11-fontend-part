import axios from "axios";
import React from "react";
import useAuth from "../useAuth/useAuth";
import { useQuery } from "@tanstack/react-query";

const useAuthUserRole = () => {
  const { user } = useAuth();

  const { isPending, error, data } = useQuery({
    queryKey: ["role"],
    enabled: !!user?.email,
    queryFn: async () => {
      const data = await axios(
        `https://bookcurrier-server.vercel.app/login-user-role/${user?.email}`
      );
      console.log(data);
      return data;
    },
  });

  return { data, isPending, error };
};

export default useAuthUserRole;
