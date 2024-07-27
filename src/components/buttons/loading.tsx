"use client";

import { ReactNode, useCallback } from "react";

export default function LoadingButton({
  type,
  children,
  isSubmitting,
  isDisabled,
  clickHandler,
  variant = 1,
}: {
  type: "submit" | "reset" | "button";
  children: ReactNode;
  isSubmitting?: boolean;
  isDisabled?: boolean;
  clickHandler?: Function;
  variant?: number;
}) {
  const handleClick = useCallback(() => {
    if (clickHandler) {
      clickHandler();
    }
  }, [clickHandler]);

  return (
    <button
      type={type}
      disabled={isDisabled}
      onClick={handleClick}
      className={`w-fit text-nowrap rounded-full p-4 px-16 ${
        variant === 1
          ? "text-white bg-primary-500 hover:bg-primary-600"
          : "text-primary-500 bg-white hover:border hover:text-white hover:border-white hover:bg-transparent"
      }  font-semibold   hover:transition-all `}
    >
      {isSubmitting ? (
        <div className="w-full flex justify-center">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth={1.5}
            stroke="currentColor"
            className="w-6 h-6 animate-spin"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="M16.023 9.348h4.992v-.001M2.985 19.644v-4.992m0 0h4.992m-4.993 0 3.181 3.183a8.25 8.25 0 0 0 13.803-3.7M4.031 9.865a8.25 8.25 0 0 1 13.803-3.7l3.181 3.182m0-4.991v4.99"
            />
          </svg>
        </div>
      ) : (
        <span className="flex items-center justify-center gap-3 ">
          {children}
        </span>
      )}
    </button>
  );
}
