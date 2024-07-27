"use client";

import { useState } from "react";
import ProductDesignTab from "./product-design";
import ProductManagementTab from "./product-management";
import SoftwareEngineeringTab from "./software-engineering";
import CloudComputingTab from "./cloud-computing";
import STAiTab from "./ST-AI";

export default function IntershipTab() {
  const [tab, setTab] = useState(1); //1,2,3,4,5
  return (
    <div className="w-full">
      {/* tab toggler */}
      <div>
        <div className="w-full bg-grey_one-500/30 p-3 rounded-full flex flex-wrap gap-10 justify-center items-center">
          {[
            {
              id: 1,
              label: "Product Design",
              tabIndex: 1,
            },
            {
              id: 2,
              label: "Product Management",
              tabIndex: 2,
            },
            {
              id: 3,
              label: "Software Engineering",
              tabIndex: 3,
            },
            {
              id: 4,
              label: "Cloud Computing",
              tabIndex: 4,
            },
            {
              id: 5,
              label: "Semantic Technologies & AI",
              tabIndex: 5,
            },
          ].map(({ id, label, tabIndex }) => {
            return (
              <button
                key={id}
                type="button"
                onClick={() => setTab(tabIndex)}
                className={` ${
                  tab === tabIndex
                    ? "bg-[#000A12E0] p-3 px-6 text-white"
                    : " text-grey_one-500 "
                }  rounded-full hover:p-3 hover:px-6 hover:bg-[#000A12E0] hover:text-white transition-all`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* tab contents */}
      <div className="w-full">
        {tab === 1 ? (
          <div className=" w-full my-20">
            <ProductDesignTab />
          </div>
        ) : tab === 2 ? (
          <div className=" w-full my-20">
            <ProductManagementTab />
          </div>
        ) : tab === 3 ? (
          <div className=" w-full my-20">
            <SoftwareEngineeringTab />
          </div>
        ) : tab === 4 ? (
          <div className=" w-full my-20">
            <CloudComputingTab />
          </div>
        ) : (
          <div className=" w-full my-20">
            <STAiTab />
          </div>
        )}
      </div>
    </div>
  );
}
