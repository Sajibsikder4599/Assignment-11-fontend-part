import React from "react";
import { Circles, DNA } from "react-loader-spinner";
const Spiner = () => {
  //   const {loading} = useContext(AuthContext)

  // if(loading) {
  //   return <Spiner></Spiner>
  // }

  return (
    <div className="h-screen flex justify-center items-center">
      <Circles
        height="80"
        width="80"
        color="#4fa94d"
        ariaLabel="circles-loading"
        wrapperStyle={{}}
        wrapperClass=""
        visible={true}
      />
    </div>
  );
};

export default Spiner;
