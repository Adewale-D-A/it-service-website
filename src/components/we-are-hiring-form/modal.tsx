"use client";

import { Dialog, Transition } from "@headlessui/react";
import React, { Fragment, useCallback, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import TextInput from "@/components/inputFields/textField";
import TextAreaInput from "@/components/inputFields/textArea";
import LoadingButton from "@/components/buttons/loading";
import SuccessModal from "../contact-form/successMessage";
import SelectField from "../inputFields/select";
import FileField from "../inputFields/fileField";

export default function WeAreHiringModal({
  show,
  setShow,
}: {
  show: boolean;
  setShow: Function;
}) {
  const closeModal = useCallback(() => {
    setShow(false);
  }, []);

  const form = useRef() as any;

  const service_id = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
  const template_id =
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID_INTERNSHIP || "";
  const public_key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [linkedIn, setLinkedIn] = useState("");
  const [shortBio, setShortBio] = useState("");
  // const [cv, setCv] = useState<File>({} as any);

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  const [openSuccess, setOpenSuccess] = useState(false);

  const submit = useCallback(
    async (e: React.SyntheticEvent) => {
      e.preventDefault();
      setIsSubmitting(true);
      setErrorMessage("");
      // const payload = {
      //   fullname: fullname,
      //   company: company,
      //   phone_number: phone,
      //   email: email,
      //   message: message,
      // };
      try {
        await emailjs.sendForm(
          service_id,
          template_id,
          form.current || "",
          public_key
        );
        setOpenSuccess(true);
        setFirstname("");
        setLastname("");
        setPhone("");
        setEmail("");
        setShortBio("");
        setLinkedIn("");
        // setCv({} as any);
        setOpenSuccess(true);
      } catch (error: any) {
        setErrorMessage(error?.text ? error?.text : "please try again later");
      } finally {
        setIsSubmitting(false);
      }
    },
    [service_id, template_id, public_key, form]
  );

  return (
    <>
      <Transition appear show={show} as={Fragment}>
        <Dialog as="div" className="relative z-10" onClose={() => closeModal()}>
          <Transition.Child
            as={Fragment}
            enter="ease-out duration-300"
            enterFrom="opacity-0"
            enterTo="opacity-100"
            leave="ease-in duration-200"
            leaveFrom="opacity-100"
            leaveTo="opacity-0"
          >
            <div className="fixed inset-0 bg-black bg-opacity-25" />
          </Transition.Child>

          <div className="fixed inset-0 overflow-y-auto">
            <div className="flex min-h-full items-center justify-center p-4 text-center">
              <Transition.Child
                as={Fragment}
                enter="ease-out duration-300"
                enterFrom="opacity-0 scale-95"
                enterTo="opacity-100 scale-100"
                leave="ease-in duration-200"
                leaveFrom="opacity-100 scale-100"
                leaveTo="opacity-0 scale-95"
              >
                <Dialog.Panel className="w-full max-w-screen-sm transform overflow-hidden rounded-2xl bg-white p-6 text-left align-middle shadow-xl transition-all">
                  <div className="flex flex-col gap-6 justify-center items-center">
                    <div className="flex justify-end w-full">
                      <button
                        type="button"
                        title="clode modal"
                        onClick={() => closeModal()}
                      >
                        <svg
                          xmlns="http://www.w3.org/2000/svg"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth={1.5}
                          stroke="currentColor"
                          className="w-6 h-6 text-red-500"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M6 18 18 6M6 6l12 12"
                          />
                        </svg>
                      </button>
                    </div>
                    <form
                      ref={form}
                      className="w-full flex flex-col gap-5"
                      onSubmit={submit}
                      // enctype="multipart/form-data"
                      // method="post"
                    >
                      <div className=" w-full grid grid-cols-1 md:grid-cols-2 gap-8">
                        {[
                          {
                            id: "firstname",
                            label: "First Name",
                            placeholder: "first name",
                            type: "text",
                            isRequired: true,
                            state: firstname,
                            setState: setFirstname,
                          },
                          {
                            id: "lastname",
                            label: "Last Name",
                            placeholder: "last name",
                            type: "text",
                            isRequired: true,
                            state: lastname,
                            setState: setLastname,
                          },
                          {
                            id: "email",
                            label: "Email",
                            placeholder: "Email",
                            type: "email",
                            isRequired: true,
                            state: email,
                            setState: setEmail,
                          },
                          {
                            id: "phone_number",
                            label: "Phone Number",
                            placeholder: "phone number",
                            type: "number",
                            isRequired: true,
                            state: phone,
                            setState: setPhone,
                          },
                        ].map((item) => (
                          <TextInput
                            key={item?.id}
                            name={item?.id}
                            inputType={item?.type}
                            value={item?.state}
                            setValue={item?.setState}
                            label={""}
                            placeholder={item?.placeholder?.toUpperCase()}
                            isRequired={item?.isRequired}
                            id={item?.id}
                          />
                        ))}
                        {/* <SelectField
                          value={internshipArea}
                          setValue={setInternshipArea}
                          label={"Internship Area"}
                          isRequired={true}
                          id={"internship_area"}
                        >
                          {[
                            {
                              id: "1",
                              value: "product-management",
                              label: "Product Management",
                            },
                            {
                              id: "2",
                              value: "software-engineering",
                              label: "Software Engineering",
                            },
                            {
                              id: "3",
                              value: "product-design",
                              label: "Product Design",
                            },
                            {
                              id: "4",
                              value: "cloud-computing",
                              label: "Cloud Computing",
                            },
                            {
                              id: "5",
                              value: "semantic-tech",
                              label: "Semantic Tech & AI",
                            },
                          ].map((item) => (
                            <option key={item?.id} value={item?.value}>
                              {item?.label}
                            </option>
                          ))}
                        </SelectField>
                        <FileField
                          name={"cv"}
                          setValue={setCv}
                          label={""}
                          placeholder={"upload CV"?.toUpperCase()}
                          isRequired={false}
                          id={"cv-upload"}
                        /> */}
                      </div>
                      <div className="w-full grid grid-cols-1 gap-8">
                        <TextInput
                          name={"linkedin"}
                          inputType={"text"}
                          value={linkedIn}
                          setValue={setLinkedIn}
                          label={""}
                          placeholder={"LinkedIn Profile"?.toUpperCase()}
                          isRequired={true}
                          id={"linkedin"}
                        />
                        <TextAreaInput
                          value={shortBio}
                          name="bio"
                          setValue={setShortBio}
                          isRequired={true}
                          id="bio"
                          label={""}
                          placeholder={"Tell us about yourself. Write not more than 250 words"?.toUpperCase()}
                        />
                      </div>
                      {errorMessage && (
                        <div className=" text-red-500 text-center flex items-center justify-center gap-4">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth={1.5}
                            stroke="currentColor"
                            className="w-6 h-6"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126ZM12 15.75h.007v.008H12v-.008Z"
                            />
                          </svg>
                          <p>{errorMessage}</p>
                        </div>
                      )}
                      <div className=" flex justify-center items-start mt-10">
                        <LoadingButton
                          type="submit"
                          isSubmitting={isSubmitting}
                          isDisabled={false}
                        >
                          Submit
                        </LoadingButton>
                      </div>
                    </form>
                  </div>
                </Dialog.Panel>
              </Transition.Child>
            </div>
          </div>
        </Dialog>
      </Transition>
      <SuccessModal
        openSuccessModal={openSuccess}
        setOpenSuccessModal={setOpenSuccess}
        closeMainModal={closeModal}
        message={{
          title: "Submitted successfully",
          description:
            "Internship request successfully submitted, we will reach out to you soon",
        }}
      />
    </>
  );
}
