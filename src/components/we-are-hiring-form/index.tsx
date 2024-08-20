"use client";

import { useState } from "react";
// import LoadingButton from "../buttons/loading";
import WeAreHiringModal from "./modal";
import LinkButton from "../buttons/links";

export default function WeAreHiringForm() {
  const [openModal, setOpenModal] = useState(false);
  return (
    <>
      <LinkButton url="/contact-us">We&apos;re hiring</LinkButton>
      {/* <LoadingButton
        type="button"
        isSubmitting={false}
        isDisabled={false}
        clickHandler={() => setOpenModal(true)}
      >
        We&apos;re hiring
      </LoadingButton> */}
      <WeAreHiringModal show={openModal} setShow={setOpenModal} />
    </>
  );
}
