"use client";

import React, { useCallback, useRef, useState } from "react";
import Link from "next/link";
import emailjs from "@emailjs/browser";
import SuccessModal from "./successMessage";
import TextInput from "@/components/inputFields/textField";
import TextAreaInput from "@/components/inputFields/textArea";
import LoadingButton from "@/components/buttons/loading";

export default function ContactForm({ closeModal }: { closeModal?: Function }) {
  const form = useRef() as any;

  const service_id = process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID || "";
  const template_id = process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID || "";
  const public_key = process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY || "";

  const [firstname, setFirstname] = useState("");
  const [lastname, setLastname] = useState("");
  const [businessEmail, setBusinessEmail] = useState("");
  const [company, setCompany] = useState("");
  const [phone, setPhone] = useState("");
  const [jobTitle, setJobTitle] = useState("");
  const [message, setMessage] = useState("");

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
        setCompany("");
        setPhone("");
        setBusinessEmail("");
        setJobTitle("");
        setMessage("");
      } catch (error) {
        setErrorMessage("please try again later");
      } finally {
        setIsSubmitting(false);
      }
    },
    [service_id, template_id, public_key, form]
  );

  return (
    <>
      <form ref={form} className=" flex flex-col gap-5" onSubmit={submit}>
        <div className=" w-full grid grid-cols-1 md:grid-cols-2 gap-10">
          {[
            {
              id: "firstname",
              label: "First Name",
              placeholder: "Enter your first name",
              type: "text",
              isRequired: true,
              state: firstname,
              setState: setFirstname,
            },
            {
              id: "lastname",
              label: "Last Name",
              placeholder: "Enter your last name",
              type: "text",
              isRequired: true,
              state: lastname,
              setState: setLastname,
            },
            {
              id: "business-email",
              label: "Business Email",
              placeholder: "Enter your business email",
              type: "email",
              isRequired: true,
              state: businessEmail,
              setState: setBusinessEmail,
            },
            {
              id: "phone_number",
              label: "Phone Number",
              placeholder: "Enter your phone number",
              type: "number",
              isRequired: true,
              state: phone,
              setState: setPhone,
            },
            {
              id: "company",
              label: "Company",
              placeholder: "Where do you work",
              type: "text",
              isRequired: false,
              state: company,
              setState: setCompany,
            },
            {
              id: "job-title",
              label: "Job title",
              placeholder: "What is your job title",
              type: "text",
              isRequired: true,
              state: jobTitle,
              setState: setJobTitle,
            },
          ].map((item) => (
            <TextInput
              key={item?.id}
              name={item?.id}
              inputType={item?.type}
              value={item?.state}
              setValue={item?.setState}
              label={item?.label?.toUpperCase()}
              placeholder={item?.placeholder}
              isRequired={item?.isRequired}
              id={item?.id}
            />
          ))}
        </div>
        <div className="w-full grid grid-cols-1 md:grid-cols-2">
          <TextAreaInput
            value={message}
            name="message"
            setValue={setMessage}
            isRequired={true}
            id="message"
            label={"How can we help"?.toUpperCase()}
            placeholder={"Write not more than 150 words"}
          />
        </div>
        {errorMessage && (
          <div className=" text-red-500 text-center flex items-center justify-center gap-4">
            {" "}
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
        <div className=" flex flex-col gap-10 mt-10">
          <LoadingButton
            type="submit"
            isSubmitting={isSubmitting}
            isDisabled={false}
          >
            Let&apos;s talk
          </LoadingButton>
          <div className=" font-semibold">
            <span>By submitting this form, you agree to Mindwalks </span>
            <Link href={"#"} className=" underline">
              Terms of Service
            </Link>{" "}
              and{" "}
            <Link href={"#"} className=" underline">
              Privacy Policy
            </Link>
            .  
          </div>
          <p className=" font-semibold">
            Looking for help with the product?{" "}
            <Link href={"#"} className=" underline">
              Go to the help center
            </Link>
             
          </p>
        </div>
      </form>
      <SuccessModal
        openSuccessModal={openSuccess}
        setOpenSuccessModal={setOpenSuccess}
        closeMainModal={closeModal}
      />
    </>
  );
}
