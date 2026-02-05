import React from "react";
import Card from "./Card.jsx";
import Link from "next/link.js";

const NoLocationInfo = ({ msg }) => {
  return (
    <>
      <Card>
        {msg}
        <br />
        <Link class="underline" href="/">
          Go back to home
        </Link>
      </Card>
    </>
  );
};

export default NoLocationInfo;
