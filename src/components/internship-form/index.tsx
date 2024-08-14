"use client";

import { useState } from "react";
import LoadingButton from "../buttons/loading";
import InternshipModal from "./modal";

export default function InternshipForm() {
  const [openModal, setOpenModal] = useState(false);
  return (
    <>
      <LoadingButton
        type="button"
        isSubmitting={false}
        isDisabled={false}
        clickHandler={() => setOpenModal(true)}
      >
        Internship
      </LoadingButton>
      <InternshipModal show={openModal} setShow={setOpenModal} />
    </>
  );
}
