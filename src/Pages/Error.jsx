import React from "react";
import { isRouteErrorResponse, useRouteError } from "react-router";

const Error = () => {
  let error = useRouteError();

  if (isRouteErrorResponse(error)) {
    return (
      <div className="h-screen flex justify-center items-center flex-col">
        <h1
          className="text-5xl cursor-pointer pb-5  text-gradiant  bg-clip-text  font-bold"
        >
          {error.status} {error.statusText}
        </h1>
        <p
          className="text-2xl 
           pb-5
              text-pink-500   font-bold"
        >
          {error.data}
        </p>
      </div>
    );
  } else if (error instanceof Error) {
    return (
      <div>
        <h1
          className="text-5xl  pb-5  text-transparent
             from-indigo-500 via-purple-500 to-pink-500  bg-clip-text  font-bold"
        >
          Error
        </h1>
        <p
          className="text-5xl cursor-pointer pb-5  bg-gradient-to-r text-transparent
             from-indigo-500 via-purple-500 to-pink-500  bg-clip-text  font-bold"
        >
          {error.message}
        </p>
        <p>The stack trace is:</p>
        <pre>{error.stack}</pre>
      </div>
    );
  } else {
    return <h1>Unknown Error</h1>;
  }
};

export default Error;
